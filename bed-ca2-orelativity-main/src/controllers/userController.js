const model = require("../models/userModel.js");

//////////////////////////////////////////////////////
// CONTROLLER FOR LOGIN
//////////////////////////////////////////////////////
module.exports.login = (req, res, next) => {
    if (!req.body.username || !req.body.password) {
        console.error("Login failed: Missing username or password");
        return res.status(400).json({ message: "Username and password are required." });
    }

    const data = { 
        username: req.body.username
    };


    const callback = (error, results) => {
        if (error) {
            console.error("Database error in login:", error);
            return res.status(500).json({ message: "Database error", error });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        
        res.locals.userId = results[0].user_id; 
        res.locals.user = {
            userId: results[0].user_id,
            username: results[0].username,
            skillpoints: results[0].skillpoints
        };

        res.locals.hash = results[0].password; 
        next();
    };

    model.getUserByUsername(data, callback);
};


//////////////////////////////////////////////////////
// CONTROLLER FOR REGISTER
//////////////////////////////////////////////////////
module.exports.register = (req, res, next) => {
    const hashedPassword = res.locals.hash;

    if (req.body.username == undefined|| req.body.email == undefined|| hashedPassword== undefined) {
        return res.status(400).json({ message: "Missing required values." });
    }

    const data = {
        username: req.body.username,
        email: req.body.email,
        password: hashedPassword
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error registering user:", error);
            res.status(500).json({ message: "Database error", error });
        } else {
            res.locals.userId = results.insertId;
            res.locals.message = `User ${req.body.username} created successfully.`;
            next();
        }
    };

    model.insertUser(data, callback);
};

//////////////////////////////////////////////////////
// MIDDLEWARE FOR CHECK IF USERNAME OR EMAIL EXISTS
//////////////////////////////////////////////////////
module.exports.checkUsernameOrEmailExist = (req, res, next) => {
    const data = {
        username: req.body.username,
        email: req.body.email
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Database error:", error);
            res.status(500).json({ message: "Database error", error });
        } else if (results.length > 0) {
            res.status(409).json({ message: "Username or email already exists" });
        } else {
            next();
        }
    };

    model.checkIfExists(data, callback);
};




module.exports.updateUserById = (req, res, next) => {
    if (req.body.username == undefined || req.body.skillpoints == undefined) {
        res.status(400).json({
            message: "Error: values are undefined"
        });
        return;
    }

    const data = {
        id: req.params.id, 
        username: req.body.username,
        skillpoints: req.body.skillpoints,
    }

    const callback = (error, results, fields) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.error("Error duplicate entry:", error);
                res.status(409).json({ message: "Username already exists" }); // error handling dont work AHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
            } else {
                console.error("Database error:", error);
                res.status(500).json({ message: "Database error", error });
            }
        } else {
            if (results.affectedRows == 0) {
                res.status(404).json({
                    message: "User not found"
                });
            }
            else res.status(204).send(); // 204 No Content
        }
    }

    model.updateById(data, callback);
}



module.exports.getPlayerCount = (req, res, next) => {
    const callback = (error, results, fields) => {  
      if (error) {
        console.error("Error getPlayerCount:", error);
        return res.status(500).json({ message: "Database error", error });
      }
  
      if (results.length === 0) {
        return res.status(404).json({ message: "No players found." });
      }
  
      res.status(200).json({ totalPlayers: results[0].totalPlayers });
    };
  
    model.selectPlayerCount(callback);
  };
  



  module.exports.getUserById = (req, res, next) => {
    const data = {
        user_id: res.locals.userId
    };
  
    const callback = (error, results, fields) => {
      if (error) {
        console.error("Error fetching user profile:", error);
        return res.status(500).json({ message: "Database error" });
      }

      const userDetails = results[0][0];
      const taskSummary = results[1][0]; 
      const pointsHistory = results[2]; 

      res.status(200).json({
        username: userDetails.username,
        email: userDetails.email,
        skillpoints: userDetails.skillpoints,
        completedTasks: {
          completed: taskSummary.completed,
          incomplete: taskSummary.incomplete,
        },
        pointsHistory,
      });
  };
  model.getProfileData(data, callback)
}


module.exports.updateSkillpoints = (req, res, next) => {

    const skillpointsToSet = res.locals.updated_skillpoints

    const data = {
        user_id: res.locals.userId
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error updating skillpoints:", error);
            return res.status(500).json({ message: "Database error while updating skillpoints" });
        }

        res.status(201).json({
            skillpoints_set_to: skillpointsToSet
        });
    };

    model.updateUserSkillpoints(data, skillpointsToSet, callback);
};

const model = require("../models/challengesModel.js");


module.exports.readAllChallenge = (req, res, next) => {
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error readAllChallenge:", error);
            res.status(500).json(error);
        }
        else res.status(200).json(results);
    }

    model.selectAll(callback);
}


module.exports.deleteChallengeById = (req, res, next) => {
    const data = {
        challenge_id: req.params.id
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error deletePlayerById:", error);
            res.status(500).json(error);
        } else {
            if (results.affectedRows == 0) {
                res.status(404).json({
                    message: "challenge not found"
                });
            }
            else res.status(204).send(); // 204 No Content            
        }
    }

    model.deleteById(data, callback);
}


module.exports.processCompletionData = (req, res, next) => {
    const formatDateForMySQL = (isoDate) => {
        const date = new Date(isoDate);
        return date.toISOString().slice(0, 19).replace('T', ' ');
    };

    if (!req.body.creation_date || req.body.completed === undefined) {
        return res.status(400).json({ message: "Missing required values" });
    }

    const data = {
        challenge_id: req.params.id,
        user_id: res.locals.userId,
        completed: req.body.completed,
        creation_date: formatDateForMySQL(req.body.creation_date),
        notes: req.body.notes || "No additional notes provided.",
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error inserting completion data:", error);
            return res.status(500).json({ message: "Database error" });
        }

        
        res.locals.updated_skillpoints = res.locals.user.skillpoints + res.locals.challenge.skillpoints
        next(); 
    };

    model.insertSingleCompletion(data, callback);
};



module.exports.readCompletionById = (req, res, next) => {
    const data = {
        challenge_id: req.params.id
    }

    const callback = (error, results, fields) => {
        console.log(results)
        if (error) {
            console.error("Error readCompletionById:", error);
            res.status(500).json(error);
        } else {
            if (results.length == 0) {
                res.status(404).json({
                    message: "Completion not found"
                });
            }
            else res.status(200).json(results);
        }
    }
    model.completionReadById(data, callback);
}



module.exports.readAllCompletedTasks = (req, res, next) => {
    const data = {
        user_id: res.locals.userId
    };

    const callback = (error, results, fields) => {
      if (error) {
        console.error("Error fetching completed tasks:", error);
        res.status(500).json({ message: "Database error" });
      } else {
        res.status(200).json(results);
      }
    };
  
    model.selectCompletedTasksByUser(data, callback);
  };
  
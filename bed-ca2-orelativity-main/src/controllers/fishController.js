const fishModel = require('../models/fishModel');
const userModel = require('../models/userModel');



module.exports.readAllRods = (req, res, next) => {
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error readAllRods:", error);
            res.status(500).json(error);
        }
        else res.status(200).json(results);
    }
    fishModel.selectAllRods(callback);
}

module.exports.readUserRods = (req, res, next) => {
    const data = {
        user_id: res.locals.userId
    }
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error readUserRods:", error);
            res.status(500).json(error);
        }
        else res.status(200).json(results);
    }
    fishModel.selectUserRods(data, callback);
}


module.exports.buyRod = (req, res, next) => {

    const data = {
        user_id: res.locals.userId,
        rod_id: res.locals.rod.rod_id,
        rod_name: res.locals.rod.rod_name,
        luck: res.locals.rod.luck
    }

    const rodPrice = res.locals.rod.price
    const userSkillPoints = res.locals.user.skillpoints

    if (userSkillPoints < rodPrice) {
        return res.status(403).json({ message: "oopsie! not enough skillpoints to buy this rod" });
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error adding rod to user:", error);
            return res.status(500).json({ message: "Database error" });
        }
        
        res.locals.updated_skillpoints = res.locals.user.skillpoints - res.locals.rod.price
        next()
    };
    fishModel.addRodToUser(data, callback);

};


module.exports.goFishing = (req, res, next) => {
    if (res.locals.userId == undefined) {
        res.status(400).send("Error: values are undefined");
        return;
    }
    const data = {
        user_id: res.locals.userId,
        rod_id: res.locals.ownedRod.rod_id,
        rod_name: res.locals.ownedRod.rod_name
    };

    const rodLuck = res.locals.ownedRod.luck;

    const random = Math.random() * 100;
    let fishType = "COMMON";
    let rarity = "COMMON";

    if (random < rodLuck * 0.5) {
        fishType = "RARE";
        rarity = "RARE";
    } else if (random < rodLuck * 0.2) {
        fishType = "LEGENDARY";
        rarity = "LEGENDARY";
    }

    // Call recordCatch and return fish image URL
    const callback = (error, fishData) => {
        console.log(fishData)
        if (error) {
            console.error("Error recording catch:", error);
            return res.status(500).json({ message: "Database error", error });
        }
        res.status(200).json({
            message: "You caught a fish!",
            fish: fishData 
        });
    };

    fishModel.recordCatch(data, fishType, rarity, callback);
};





module.exports.topFishersByRarity = (req, res, next) => {
    const data = {
        rarity: req.params.rarity
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error fetching top fishers:", error);
            return res.status(500).json({ message: "Database error", error });
        }

        if (results.length == 0) {
            return res.status(404).json({ message: "No users found for this rarity" });
        }
        console.log(results)
        res.status(200).json({
            fish_rarity: req.params.rarity,
            results
        });
    }
    fishModel.getTopFishersByRarity(data, callback)
};

module.exports.getFishesByUser = (req, res, next) => {
    if (res.locals.userId == undefined) {
        res.status(400).send("Error: values are undefined");
        return;
    }
    const data = {
        user_id: res.locals.userId
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error fetching top fishers:", error);
            return res.status(500).json({ message: "Database error", error });
        }

        if (results.length == 0) {
            return res.status(404).json({ message: "this user has not caught any fish" });
        }
        
        res.status(200).json(results);
    }
    fishModel.getAllFishesByUserId(data, callback)
}

module.exports.sellFish = (req, res, next) => {
    if (res.locals.userId == undefined || req.body.rarity == undefined || req.body.count == undefined) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const data = {
        user_id: res.locals.userId,
        rarity: req.body.rarity, 
        count: req.body.count
    };

    let skillPointsAdded = 0;

    if (data.rarity == "COMMON") {
        skillPointsAdded = 2* data.count;
    } else if (data.rarity == "RARE") {
        skillPointsAdded = 5* data.count;
    } else if (data.rarity == "LEGENDARY") {
        skillPointsAdded = 10* data.count;
    } else {
        return res.status(400).json({ message: "invalid rarity specified, please make sure the rarity is in all capital letters" });
    }

    res.locals.updated_skillpoints = res.locals.user.skillpoints + skillPointsAdded

    const callback = (fetchError, fetchResults, fields) => {
        if (fetchError) {
            console.error("Error deleting fish catch:", fetchError);
            return res.status(500).json({ message: "Database error", error: fetchError });
        }
        
        next()
    }
    fishModel.deleteFishByRarity(data, callback);
}

module.exports.getEquippedRods = (req, res, next) => {
    const data = { 
        user_id: res.locals.userId 
    };

    const callback = (error, results) => {
        if (error) {
            console.error("Error fetching equipped rods:", error);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(200).json(results);
        console.log("Fetching equipped rods for user:", data.user_id);

    };

    fishModel.getEquippedRods(data, callback);
};

module.exports.equipRod = (req, res, next) => {
    const data = {
        user_id: res.locals.userId,
        rod_id: req.body.rod_id,
        rod_name: res.locals.rod.rod_name,
        luck: res.locals.rod.luck
    };

    const checkLimitCallback = (error, results) => {
        if (error) {
            console.error("Error checking equipped rods:", error);
            return res.status(500).json({ message: "Database error" });
        }

        if (results.length >= 1) {
            return res.status(403).json({
                message: "Max 1 rod can be equipped at a time!" 
            });
        }

        fishModel.equipRod(data, equipCallback);
    };

    const equipCallback = (error) => {
        if (error) {
            console.error("Error equipping rod:", error);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(201).json({ 
            message: "Rod equipped successfully!" 
        });
    };

    fishModel.checkEquippedRodLimit(data, checkLimitCallback);
};

module.exports.unequipRod = (req, res, next) => {
    const data = {
        user_id: res.locals.userId,
        rod_id: req.params.id
    };

    const callback = (error) => {
        if (error) {
            console.error("Error unequipping rod:", error);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(200).json({ message: "Rod unequipped successfully!" });
    };

    fishModel.unequipRod(data, callback);
};
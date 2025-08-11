const challengeModel = require("../models/challengesModel.js");
const userModel = require("../models/userModel.js");
const fishModel = require("../models/fishModel.js");


module.exports.validateChallenge = (req, res, next) => {
    if (req.params.id == undefined) {
        res.status(400).send("Error: values are undefined");
        return;
    }

    const data = {
        challenge_id: req.params.id
    };

    const callback = (error, results, fields) => {
        console.log(results)
        if (error) {
            console.error("Error validateChallenge:", error);
            return res.status(500).json(error);
        }

        if (results.length == 0) {
            return res.status(404).json({
                message: "Challenge not found"
            });
        }

        res.locals.challenge = results[0];
        next();
    };

    challengeModel.getFitnessChallengeById(data, callback);
};


module.exports.validateUser = (req, res, next) => {
    if (res.locals.userId == undefined) {
        res.status(400).send("Error: values are undefined");
        return;
    }

    const data = {
        user_id: res.locals.userId
    };

    const callback = (error, results, fields) => {
        console.log(results)
        if (error) {
            console.error("Error validateUser:", error);
            return res.status(500).json(error);
        }

        if (results.length == 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.locals.user = results[0];
        next();
    };

    userModel.getUserById(data, callback);
};


module.exports.validateRod = (req, res, next) => {
    if (req.body.rod_id == undefined) {
        res.status(400).send("Error: values are undefined");
        return;
    }

    const data = {
        rod_id: req.body.rod_id
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error validateRod:", error);
            return res.status(500).json(error);
        }

        if (results.length == 0) {
            return res.status(404).json({
                message: "Rod not found"
            });
        }
        console.log(results)

        res.locals.rod = results[0];
        next();
    };
    fishModel.getRodById(data, callback);
}


module.exports.validateRodOwnership = (req, res, next) => {

    const data = {
        user_id: res.locals.userId
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error checking rod ownership:", error);
            return res.status(500).json({ message: "Database error", error });
        }

        if (results.length === 0) {
            return res.status(403).json({ message: "You do not own this rod" });
        }
        console.log(results)

        res.locals.ownedRod = results[0];
        next();
    }
    fishModel.checkUserRodEquipped(data, callback)

};



module.exports.validateFishOwnership = (req, res, next) => {

    if (res.locals.userId == undefined || req.body.rarity == undefined || req.body.count == undefined) {
        return res.status(400).json({ message: "values are undefined" });
    }

    const data = {
        user_id: res.locals.userId,
        rarity: req.body.rarity,
        count: req.body.count
    };


    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error validateFishOwnership:", error);
            return res.status(500).json({ message: "Database error", error });
        }

        const totalFishOwned = results[0]?.count || 0;

        if (totalFishOwned < data.count) {
            return res.status(403).json({
                message: `user owns insufficient fish of '${data.rarity}'. they own ${totalFishOwned}, but tried to sell ${data.count}. haha naughty naughtyyy!.`
            });
        }

        res.locals.totalFishOwned = totalFishOwned;

        next();
    }
    fishModel.getFishCountByRarity(data, callback)

};
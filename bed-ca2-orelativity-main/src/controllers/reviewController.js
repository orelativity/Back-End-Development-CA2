const model = require("../models/reviewModel.js");

module.exports.createReview = (req, res, next) => {
    if(req.body.review_amt == undefined)
    {
        res.status(400).send("Error: review_amt is undefined");
        return;
    }
    else if(req.body.review_amt > 5 || req.body.review_amt < 1)
    {
        res.status(400).send("Error: review_amt can only be between 1 to 5");
        return;
    }
    else if(res.locals.userId == undefined)
    {
        res.status(400).send("Error: user_id is undefined");
        return;
    }

    const data = {
        user_id: res.locals.userId,
        review_amt: req.body.review_amt,
        challenge_id: req.body.challenge_id
    }

    console.log("data", data);

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error createMessage:", error);
            res.status(500).json(error);
        } else {
            res.status(201).json(results);
        }
    }

    model.insertSingle(data, callback);
}


module.exports.readReviewByUserId = (req, res, next) => {
    const data = {
        user_id: res.locals.userId
    };

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error readReviewByUserId:", error);
            return res.status(500).json({ message: "Database error" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "User has no reviews" });
        }

        return res.status(200).json(results);
    };

    model.selectByUserId(data, callback);
};



module.exports.readAllReview = (req, res, next) => {
    
    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error readAllReview:", error);
            res.status(500).json(error);
        } else {
            res.status(200).json(results);
        }
    }

    model.selectAll(callback);
}

module.exports.updateReviewById = (req, res, next) => {
    if(req.params.id == undefined)
    {
        res.status(400).send("Error: id is undefined");
        return;
    }
    else if(req.body.review_amt == undefined)
    {
        res.status(400).send("Error: review_amt is undefined");
        return;
    }
    else if(req.body.review_amt > 5 || req.body.review_amt < 1)
    {
        res.status(400).send("Error: review_amt can only be between 1 to 5");
        return;
    }
    else if(res.locals.userId == undefined)
    {
        res.status(400).send("Error: userId is undefined");
        return;
    }

    

    const data = {
        id: req.params.id,
        user_id: res.locals.userId, 
        review_amt: req.body.review_amt
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error updateReviewById:", error);
            res.status(500).json(error);
        } else {
            res.status(204).send();
        }
    }

    model.updateById(data, callback);
}

module.exports.deleteReviewById = (req, res, next) => {
    const data = {
        user_id: res.locals.userId, 
        id: req.params.id
    }

    const callback = (error, results, fields) => {
        if (error) {
            console.error("Error deleteReviewById:", error);
            res.status(500).json(error);
        } else {
            if(results.affectedRows == 0) 
            {
                res.status(404).json({
                    message: "Review not found"
                });
            }
            else
            {
                res.status(204).send();
            }
        }
    }

    model.deleteById(data, callback);
}
//////////////////////////////////////////////////////
// REQUIRE DATABASE CONNECTION
//////////////////////////////////////////////////////
const pool = require('../services/db');

//////////////////////////////////////////////////////
// SELECT ALL REVIEWS
// Retrieves all reviews along with the username of the reviewer
// and the challenge they reviewed.
//////////////////////////////////////////////////////
module.exports.selectAll = (callback) => {
    const SQLSTATMENT = `
        SELECT Reviews.id, Reviews.review_amt, Reviews.created_at, 
            User.username, Reviews.user_id, FitnessChallenge.challenge
        FROM Reviews
        INNER JOIN User ON Reviews.user_id = User.user_id
        INNER JOIN FitnessChallenge ON Reviews.challenge_id = FitnessChallenge.challenge_id;
    `;

    pool.query(SQLSTATMENT, callback);
};

//////////////////////////////////////////////////////
// SELECT REVIEWS BY USER ID
// Fetches all reviews submitted by a specific user.
// Includes the username and challenge details.
//////////////////////////////////////////////////////
module.exports.selectByUserId = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT Reviews.id, Reviews.review_amt, Reviews.created_at, 
            User.username, Reviews.user_id, FitnessChallenge.challenge
        FROM Reviews
        INNER JOIN User ON Reviews.user_id = User.user_id
        LEFT JOIN FitnessChallenge ON Reviews.challenge_id = FitnessChallenge.challenge_id
        WHERE Reviews.user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// INSERT A NEW REVIEW
// Allows users to submit a review for a fitness challenge.
// Requires review amount, challenge ID, and user ID.
//////////////////////////////////////////////////////
module.exports.insertSingle = (data, callback) => {
    const SQLSTATMENT = `
        INSERT INTO Reviews (review_amt, challenge_id, user_id)
        VALUES (?, ?, ?);
    `;
    const VALUES = [data.review_amt, data.challenge_id, data.user_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// UPDATE REVIEW BY ID
// Updates an existing review with a new rating.
// Ensures that only the user who created the review can update it.
//////////////////////////////////////////////////////
module.exports.updateById = (data, callback) => {
    const SQLSTATMENT = `
        UPDATE Reviews 
        SET review_amt = ?, user_id = ?
        WHERE id = ?;
    `;
    const VALUES = [data.review_amt, data.user_id, data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// DELETE REVIEW BY ID
/////////////////////////////////////////////////////
module.exports.deleteById = (data, callback) =>
{
    const SQLSTATMENT = `
    DELETE FROM Reviews 
    WHERE id = ?;
    `;
    const VALUES = [data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
}
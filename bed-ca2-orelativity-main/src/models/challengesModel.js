//////////////////////////////////////////////////////
// REQUIRE DATABASE CONNECTION
//////////////////////////////////////////////////////
const pool = require('../services/db');

//////////////////////////////////////////////////////
// SELECT ALL FITNESS CHALLENGES
// Retrieves all fitness challenges from the FitnessChallenge table.
//////////////////////////////////////////////////////
module.exports.selectAll = (callback) => {
    const SQLSTATMENT = `
        SELECT * FROM FitnessChallenge;
    `;
    pool.query(SQLSTATMENT, callback);
};

//////////////////////////////////////////////////////
// GET FITNESS CHALLENGE BY ID
// Fetches a specific fitness challenge using its challenge_id.
//////////////////////////////////////////////////////
module.exports.getFitnessChallengeById = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM FitnessChallenge
        WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// DELETE FITNESS CHALLENGE BY ID
// Removes a fitness challenge entry using its challenge_id.
//////////////////////////////////////////////////////
module.exports.deleteById = (data, callback) => {
    const SQLSTATMENT = `
        DELETE FROM FitnessChallenge 
        WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// INSERT A NEW COMPLETION RECORD
// Logs a user's completion of a fitness challenge in UserCompletion table.
//////////////////////////////////////////////////////
module.exports.insertSingleCompletion = (data, callback) => {
    const SQLSTATMENT = `
        INSERT INTO UserCompletion (challenge_id, user_id, completed, creation_date, notes) 
        VALUES (?, ?, ?, ?, ?);

        SELECT * FROM UserCompletion
        WHERE complete_id = LAST_INSERT_ID();
    `;
    const VALUES = [data.challenge_id, data.user_id, data.completed, data.creation_date, data.notes];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET COMPLETION RECORD BY CHALLENGE ID
// Retrieves all users who have completed a specific fitness challenge.
//////////////////////////////////////////////////////
module.exports.completionReadById = (data, callback) => {
    const SQLSTATMENT = ` 
        SELECT * FROM UserCompletion
        WHERE challenge_id = ?;
    `;
    const VALUES = [data.challenge_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET ALL COMPLETED TASKS BY A USER
// Fetches all completed fitness challenges for a specific user.
//////////////////////////////////////////////////////
module.exports.selectCompletedTasksByUser = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT 
            UserCompletion.complete_id, 
            FitnessChallenge.challenge, 
            UserCompletion.creation_date, 
            UserCompletion.notes
        FROM UserCompletion 
        INNER JOIN FitnessChallenge 
            ON UserCompletion.challenge_id = FitnessChallenge.challenge_id
        WHERE UserCompletion.user_id = ?
            AND UserCompletion.completed = TRUE
        ORDER BY UserCompletion.creation_date DESC;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

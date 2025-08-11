//////////////////////////////////////////////////////
// REQUIRE DATABASE CONNECTION
//////////////////////////////////////////////////////
const pool = require('../services/db');

//////////////////////////////////////////////////////
// SELECT TOTAL NUMBER OF PLAYERS
// Retrieves the total count of registered users
//////////////////////////////////////////////////////
module.exports.selectPlayerCount = (callback) => {
    const SQLSTATEMENT = `
      SELECT COUNT(*) AS totalPlayers FROM User;
    `;
    const VALUES = [];
  
    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// UPDATE USER BY ID
// Updates a user's username and skillpoints based on their ID
//////////////////////////////////////////////////////
module.exports.updateById = (data, callback) => {
    const SQLSTATMENT = `
        UPDATE User 
        SET username = ?, skillpoints = ?
        WHERE user_id = ?;
    `;
    const VALUES = [data.username, data.skillpoints, data.id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET USER BY ID
// Fetches all details of a user based on their ID
//////////////////////////////////////////////////////
module.exports.getUserById = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM User
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// UPDATE USER SKILLPOINTS
// Updates a user's skill points by setting a new value
//////////////////////////////////////////////////////
module.exports.updateUserSkillpoints = (data, skillpointsToSet, callback) => {
    const SQLSTATEMENT = `
        UPDATE User
        SET skillpoints = ?
        WHERE user_id = ?;
    `;
    const VALUES = [skillpointsToSet, data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// INSERT NEW USER
// Registers a new user with a username, email, and password
//////////////////////////////////////////////////////
module.exports.insertUser = (data, callback) => {
    const SQLSTATMENT = `
        INSERT INTO User (username, email, password) 
        VALUES (?, ?, ?)
    `;
    const VALUES = [data.username, data.email, data.password];
    
    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// CHECK IF USERNAME OR EMAIL EXISTS
// Verifies if a username or email is already taken before registration
//////////////////////////////////////////////////////
module.exports.checkIfExists = (data, callback) => {
    const SQLSTATMENT = `
        SELECT * FROM User
        WHERE username = ? OR email = ?
    `;
    const VALUES = [data.username, data.email];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET USER BY USERNAME
// Retrieves a user’s details using their username
//////////////////////////////////////////////////////
module.exports.getUserByUsername = (data, callback) => {
    const SQLSTATMENT = `
        SELECT * FROM User
        WHERE username = ?
    `;
    const VALUES = [data.username];

    pool.query(SQLSTATMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET USER PROFILE DATA
// Retrieves user profile data, including:
// - Username, email, and skill points
// - Count of completed and incomplete fitness challenges
// - Skill points history from completed challenges
//////////////////////////////////////////////////////
module.exports.getProfileData = (data, callback) => {
    const SQLSTATMENT = `
        SELECT username, email, skillpoints FROM User WHERE user_id = ?;
        SELECT 
            COUNT(CASE WHEN completed = TRUE THEN 1 END) AS completed,
            COUNT(CASE WHEN completed = FALSE THEN 1 END) AS incomplete
        FROM UserCompletion WHERE user_id = ?;
        SELECT creation_date AS date, skillpoints AS points
        FROM UserCompletion
        JOIN FitnessChallenge ON UserCompletion.challenge_id = FitnessChallenge.challenge_id
        WHERE user_id = ?
        ORDER BY creation_date;
    `;
    const VALUES = [data.user_id, data.user_id, data.user_id];

    pool.query(SQLSTATMENT, VALUES, callback);
};

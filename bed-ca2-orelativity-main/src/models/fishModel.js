//////////////////////////////////////////////////////
// REQUIRE DATABASE CONNECTION
//////////////////////////////////////////////////////
const pool = require('../services/db');

//////////////////////////////////////////////////////
// SELECT ALL RODS FROM SHOP
// Retrieves a list of all rods available for purchase
// from the FishingShop table.
//////////////////////////////////////////////////////
module.exports.selectAllRods = (callback) => {
    const SQLSTATMENT = `
        SELECT rod_id, rod_name, luck, price
        FROM FishingShop;
    `;
    pool.query(SQLSTATMENT, callback);
};

//////////////////////////////////////////////////////
// SELECT ROD BY ID
// Fetches a specific rod's details using its rod_id.
//////////////////////////////////////////////////////
module.exports.getRodById = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM FishingShop
        WHERE rod_id = ?;
    `;
    const VALUES = [data.rod_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// ADD ROD TO USER INVENTORY
// Inserts a newly purchased rod into the UserRods table
// linking it to the user who bought it.
//////////////////////////////////////////////////////
module.exports.addRodToUser = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO UserRods (user_id, rod_id, rod_name, luck)
        VALUES (?, ?, ?, ?);
    `;
    const VALUES = [data.user_id, data.rod_id, data.rod_name, data.luck];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// CHECK IF USER HAS AN EQUIPPED ROD
// Checks if a user has equipped a rod from the EquippedRods table.
//////////////////////////////////////////////////////
module.exports.checkUserRodEquipped = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM EquippedRods
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// RECORD A NEW FISH CATCH
// Saves a user's fishing result, logging the fish type,
// rarity, and rod used in the FishingCatches table.
//////////////////////////////////////////////////////
module.exports.recordCatch = (data, fishType, rarity, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO FishingCatches (user_id, rod_id, rod_name, fish_type, rarity)
        VALUES (?, ?, ?, ?, ?);
    `;
    const VALUES = [data.user_id, data.rod_id, data.rod_name, fishType, rarity];

    pool.query(SQLSTATEMENT, VALUES, (error, results) => {
        if (error) return callback(error, null);

        // Return fish data manually
        const fishData = {
            fishType: fishType,
            rarity: rarity
        };

        callback(null, fishData);
    });
};


//////////////////////////////////////////////////////
// GET TOTAL NUMBER OF A SPECIFIC RARITY OF FISH
// Counts the number of fish of a given rarity owned by the user.
//////////////////////////////////////////////////////
module.exports.getFishCountByRarity = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT COUNT(*) AS count
        FROM FishingCatches
        WHERE user_id = ? AND rarity = ?;
    `;
    const VALUES = [data.user_id, data.rarity];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET TOP FISHERS BY RARITY
// Retrieves the top 20 users who have caught the most fish
// of a specific rarity.
//////////////////////////////////////////////////////
module.exports.getTopFishersByRarity = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT User.username, COUNT(*) AS total_fish
        FROM FishingCatches
        JOIN User ON FishingCatches.user_id = User.user_id
        WHERE rarity = ?
        GROUP BY User.username
        ORDER BY total_fish DESC
        LIMIT 20;
    `;
    const VALUES = [data.rarity];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET ALL FISHES OWNED BY USER
// Retrieves a summary of all fish owned by the user,
// categorized by rarity.
//////////////////////////////////////////////////////
module.exports.getAllFishesByUserId = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT user_id, rarity, COUNT(*) AS total_fish
        FROM FishingCatches
        WHERE user_id = ?
        GROUP BY user_id, rarity
        ORDER BY total_fish DESC;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// DELETE FISHES BY RARITY
// Removes a specified number of fish of a certain rarity
// from a user's inventory.
//////////////////////////////////////////////////////
module.exports.deleteFishByRarity = (data, callback) => {
    const SQLSTATEMENT = `
        DELETE FROM FishingCatches
        WHERE user_id = ? AND rarity = ?
        ORDER BY catch_date ASC
        LIMIT ?;
    `;
    const VALUES = [data.user_id, data.rarity, data.count];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET RODS OWNED BY USER
// Retrieves all rods currently owned by the user.
//////////////////////////////////////////////////////
module.exports.selectUserRods = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT rod_id, rod_name, luck
        FROM UserRods
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// GET EQUIPPED RODS BY USER
// Retrieves all rods currently equipped by the user.
//////////////////////////////////////////////////////
module.exports.getEquippedRods = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT rod_id, rod_name, luck
        FROM EquippedRods
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// CHECK IF USER EXCEEDED EQUIPPED ROD LIMIT
// Verifies whether the user has exceeded the maximum number of rods
// they can equip at one time.
//////////////////////////////////////////////////////
module.exports.checkEquippedRodLimit = (data, callback) => {
    const SQLSTATEMENT = `
        SELECT * FROM EquippedRods 
        WHERE user_id = ?;
    `;
    const VALUES = [data.user_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// EQUIP A ROD
// Allows a user to equip a rod from their inventory.
//////////////////////////////////////////////////////
module.exports.equipRod = (data, callback) => {
    const SQLSTATEMENT = `
        INSERT INTO EquippedRods (user_id, rod_id, rod_name, luck)
        VALUES (?, ?, ?, ?);
    `;
    const VALUES = [data.user_id, data.rod_id, data.rod_name, data.luck];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

//////////////////////////////////////////////////////
// UNEQUIP A ROD
// Allows a user to unequip a rod and move it back to inventory.
//////////////////////////////////////////////////////
module.exports.unequipRod = (data, callback) => {
    const SQLSTATEMENT = `
        DELETE FROM EquippedRods 
        WHERE user_id = ? AND rod_id = ?;
    `;
    const VALUES = [data.user_id, data.rod_id];

    pool.query(SQLSTATEMENT, VALUES, callback);
};

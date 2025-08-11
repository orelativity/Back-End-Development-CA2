const pool = require("../services/db");

const bcrypt = require("bcrypt");
const saltRounds = 10;

const callback = (error, results, fields) => {
  if (error) {
    console.error("Error creating tables:", error);
  } else {
    console.log("Tables created successfully");
  }
  process.exit();
}

bcrypt.hash('1234', saltRounds, (error, hash) => {
  if (error) {
    console.error("Error hashing password:", error);
  } else {
    console.log("Hashed password:", hash);

const SQLSTATEMENT = `

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS User;
DROP TABLE IF EXISTS FitnessChallenge;
DROP TABLE IF EXISTS UserCompletion;
DROP TABLE IF EXISTS Pets;
DROP TABLE IF EXISTS FishingShop;
DROP TABLE IF EXISTS UserRods;
DROP TABLE IF EXISTS FishingCatches;
DROP TABLE IF EXISTS EquippedRods;
DROP TABLE IF EXISTS Reviews;


SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE User (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE,
  email TEXT NOT NULL,
  password TEXT NOT NULL,
  created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  skillpoints INT DEFAULT 0
);

CREATE TABLE FitnessChallenge (
  challenge_id INT AUTO_INCREMENT PRIMARY KEY,
  creator_id INT NOT NULL,
  challenge TEXT NOT NULL,
  skillpoints INT NOT NULL
);

CREATE TABLE UserCompletion (
  complete_id INT AUTO_INCREMENT PRIMARY KEY,
  challenge_id INT NOT NULL,
  user_id INT NOT NULL,
  completed BOOL NOT NULL,
  creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  notes TEXT
);


CREATE TABLE FishingShop (
  rod_id INT AUTO_INCREMENT PRIMARY KEY,
  rod_name VARCHAR(100) NOT NULL UNIQUE,
  price INT NOT NULL,
  luck INT NOT NULL            
);

CREATE TABLE UserRods (
  special_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  rod_id INT NOT NULL,
  rod_name TEXT NOT NULL,
  luck INT NOT NULL
);

CREATE TABLE EquippedRods (
    equip_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    rod_id INT NOT NULL,
    rod_name VARCHAR(100) NOT NULL,
    luck INT NOT NULL
);

CREATE TABLE FishingCatches (
  catch_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  rod_id INT NOT NULL,
  rod_name TEXT NOT NULL,
  fish_type VARCHAR(100) NOT NULL, 
  rarity VARCHAR(50) NOT NULL,    
  catch_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  challenge_id INT NOT NULL,
  review_amt INT NOT NULL,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



INSERT INTO User (username, email, skillpoints, password) VALUES
('jack', 'lmao@gmail.com', 238, '${hash}'),
('alice', 'alice@example.com', 120, '${hash}'),
('bob', 'bob@example.com', 350, '${hash}'),
('charlie', 'charlie@example.com', 540, '${hash}'),
('david', 'david@example.com', 150, '${hash}'),
('emma', 'emma@example.com', 470, '${hash}'),
('frank', 'frank@example.com', 90, '${hash}'),
('grace', 'grace@example.com', 320, '${hash}'),
('harry', 'harry@example.com', 210, '${hash}'),
('ivy', 'ivy@example.com', 275, '${hash}'),
('james', 'james@example.com', 430, '${hash}'),
('karen', 'karen@example.com', 390, '${hash}'),
('leo', 'leo@example.com', 500, '${hash}'),
('mia', 'mia@example.com', 125, '${hash}'),
('nate', 'nate@example.com', 215, '${hash}');

INSERT INTO FitnessChallenge (creator_id, challenge, skillpoints) VALUES
(1, 'Complete 2.4km within 15 minutes', 50),
(2, 'Cycle around the island for at least 50km', 100),
(3, 'Complete a full marathon (42.2km)', 200),
(4, 'Hold a plank for 5 minutes', 50),
(5, 'Perform 100 push-ups in one session', 75),
(6, 'Swim 1km without stopping', 120),
(7, 'Climb 100 floors on a stair machine', 90),
(8, 'Run 10km under 50 minutes', 130),
(9, 'Rowing machine for 5km', 60),
(10, 'Bicycle 100km', 250),
(11, 'Jump rope for 10 minutes', 40),
(12, 'Deadlift double your body weight', 180),
(13, 'Complete a triathlon', 500),
(14, 'Do 50 pull-ups in one session', 150),
(15, 'Run 5km under 25 minutes', 80);

INSERT INTO FishingCatches (user_id, rod_id, rod_name, fish_type, rarity) VALUES
(1, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(2, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(2, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(1, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(1, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(3, 1, 'Basic Rod', 'COMMON', 'COMMON'),
(1, 2, 'Silver Rod', 'RARE', 'RARE'),
(1, 2, 'Silver Rod', 'RARE', 'RARE'),
(2, 2, 'Silver Rod', 'RARE', 'RARE'),
(2, 2, 'Silver Rod', 'RARE', 'RARE'),
(2, 2, 'Silver Rod', 'RARE', 'RARE'),
(3, 2, 'Silver Rod', 'RARE', 'RARE'),
(3, 2, 'Silver Rod', 'RARE', 'RARE'),
(2, 2, 'Silver Rod', 'RARE', 'RARE'),
(1, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY'),
(2, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY'),
(3, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY'),
(3, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY'),
(3, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY'),
(3, 3, 'Golden Rod', 'LEGENDARY', 'LEGENDARY');



INSERT INTO FishingShop (rod_name, price, luck) VALUES
('Basic Rod', 50, 10),
('Silver Rod', 150, 20),
('Golden Rod', 500, 35),
('Platinum Rod', 1000, 50),
('Diamond Rod', 2500, 75),
('Mythical Rod', 5000, 100);

INSERT INTO Reviews (challenge_id, review_amt, user_id) VALUES
(1, 5, 1),
(2, 4, 2),
(3, 3, 3),
(4, 5, 4),
(5, 2, 5),
(6, 4, 6),
(7, 3, 7),
(8, 5, 8),
(9, 4, 9),
(10, 3, 10),
(11, 5, 11),
(12, 4, 12),
(13, 3, 13),
(14, 5, 14),
(15, 4, 15);
`;

pool.query(SQLSTATEMENT, callback);
}
});


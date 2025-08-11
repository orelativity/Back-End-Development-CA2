//////////////////////////////////////////////////////
// REQUIRE BCRYPT MODULE
//////////////////////////////////////////////////////
const bcrypt = require("bcrypt");
require('dotenv').config(); //read .env file and set environment variables


//////////////////////////////////////////////////////
// SET SALT AND PEPPER
//////////////////////////////////////////////////////
const saltRounds = 10;
const PEPPER = process.env.PEPPER; // Use environment variable or empty string if undefined



//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR COMPARING PASSWORD
//////////////////////////////////////////////////////
module.exports.comparePassword = (req, res, next) => {
  const inputPasswordWithPepper = req.body.password + PEPPER; // With pepper

    // Check password
    const callback = (err, isMatch) => {
      if (err) {
        console.error("Error bcrypt:", err);
        res.status(500).json(err);
      } 
      if (isMatch) {
          next();
        } else {
          res.status(401).json({
            message: "Wrong password",
          });
        }
      }
    bcrypt.compare(inputPasswordWithPepper, res.locals.hash, callback);
  };
//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR HASHING PASSWORD
//////////////////////////////////////////////////////
module.exports.hashPassword = (req, res, next) => {
  const passwordWithPepper = req.body.password + PEPPER; // Append pepper

    const callback = (err, hash) => {
      if (err) {
        console.error("Error bcrypt:", err);
        res.status(500).json(err);
      } else {
        res.locals.hash = hash;
        next();
      }
    };
  
    bcrypt.hash(passwordWithPepper, saltRounds, callback);
  };
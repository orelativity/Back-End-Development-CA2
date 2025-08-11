const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController'); 


/////////////////////////////////////////

const userRoutes = require('./userRoutes');  
router.use("/users", userRoutes)

const challengeRoutes = require('./challengesRoutes');  
router.use("/challenges", challengeRoutes)

const fishRoutes = require('./fishRoutes')
router.use("/fish", fishRoutes)

const reviewRoutes = require('./reviewRoutes');
router.use("/review", reviewRoutes);




/////////////////////////////////////////
module.exports = router;

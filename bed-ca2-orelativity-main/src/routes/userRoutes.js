const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const jwtMiddleware = require('../middlewares/jwtMiddleware'); 
const bcryptMiddleware = require('../middlewares/bcryptMiddleware'); 
/////////////////////////////////////////

router.put('/:id', controller.updateUserById)
router.get('/playerCount', controller.getPlayerCount);
router.post("/login", controller.login, bcryptMiddleware.comparePassword, jwtMiddleware.generateToken, jwtMiddleware.sendToken);
router.post("/register", controller.checkUsernameOrEmailExist, bcryptMiddleware.hashPassword, controller.register, jwtMiddleware.generateToken, jwtMiddleware.sendToken);
router.get("/profile", jwtMiddleware.verifyToken, controller.getUserById);

/////////////////////////////////////////
module.exports = router;

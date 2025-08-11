const express = require('express');
const router = express.Router();

const controller = require('../controllers/challengesController');
const userController = require('../controllers/userController');
const middleware = require('../controllers/middleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware'); 

/////////////////////////////////////////

router.get("/", jwtMiddleware.verifyToken, controller.readAllChallenge);
router.delete('/:id', controller.deleteChallengeById)
router.post("/:id", jwtMiddleware.verifyToken, middleware.validateChallenge, middleware.validateUser, controller.processCompletionData,userController.updateSkillpoints)
router.get('/completed',jwtMiddleware.verifyToken, controller.readAllCompletedTasks);
router.get('/:id/', controller.readCompletionById)


/////////////////////////////////////////
module.exports = router;

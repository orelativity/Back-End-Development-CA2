const express = require('express');
const router = express.Router();

const controller = require('../controllers/fishController');
const userController = require('../controllers/userController');
const middleware = require('../controllers/middleware');
const jwtMiddleware = require('../middlewares/jwtMiddleware'); 


router.get('/rods', controller.readAllRods)
router.get('/userRods', jwtMiddleware.verifyToken, controller.readUserRods)
router.get('/equippedRods', jwtMiddleware.verifyToken, controller.getEquippedRods);
router.post('/equipRod', jwtMiddleware.verifyToken, middleware.validateRod, controller.equipRod);
router.delete('/unequipRod/:id', jwtMiddleware.verifyToken, controller.unequipRod);
router.post('/buyRod', jwtMiddleware.verifyToken, middleware.validateUser, middleware.validateRod, controller.buyRod, userController.updateSkillpoints);
router.post('/goFishing', jwtMiddleware.verifyToken, middleware.validateRodOwnership, controller.goFishing);
router.get('/topFishers/:rarity', controller.topFishersByRarity);
router.get('/userFishes', jwtMiddleware.verifyToken, middleware.validateUser, controller.getFishesByUser)
router.delete('/sellFish', jwtMiddleware.verifyToken, middleware.validateUser, middleware.validateFishOwnership, controller.sellFish, userController.updateSkillpoints)



module.exports = router;

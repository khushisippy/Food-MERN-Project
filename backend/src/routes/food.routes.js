const express = require('express');
const foodController = require("../controllers/food.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const router = express.Router();
const multer = require('multer');
const upload = multer({
    storage:multer.memoryStorage(),

})

// POST /api/food/[protected]
router.post('/',
    authMiddleware.authFoodPartnerMiddleware,
    upload.single("mama"),
    foodController.createFood)

// GET /api/food/partner/me/[protected]
router.get('/partner/me',
    authMiddleware.authFoodPartnerMiddleware,
    foodController.getPartnerProfile)

// GET /api/food/partner/:id
router.get('/partner/:id',
    foodController.getPartnerProfileById)

    // GET /api/food/[public]
    router.get("/",
        foodController.getFoodItems)
    
 
module.exports = router;
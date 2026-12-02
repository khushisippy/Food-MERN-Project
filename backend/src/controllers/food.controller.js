const foodModel = require('../models/food.model');
const foodPartnerModel = require('../models/foodpartner.model');
const storageService = require('./services/storage.service');
const {v4:uuid} = require("uuid")

async function createFood(req,res){
    if (!req.file) {
        return res.status(400).json({ message: "Please upload a food video." })
    }
    const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid())
    
    const foodItem = await foodModel.create({
        name:req.body.name,
        description:req.body.description,
        video:fileUploadResult.url,
        foodPartner:req.foodPartner._id
    })

    res.status(201).json({
        message:"food created successfully",
        food: foodItem
    })
}

async function getFoodItems(req,res){
    const foodItems = await foodModel.find({}).populate('foodPartner', 'name address')
        res.status(200).json({
            message:"food items fetched successfully",
            foodItems
        })
    
}

async function getPartnerProfile(req,res){
    const foodPartner = await foodPartnerModel.findById(req.foodPartner._id)
        .select('name contactName phone address email')
    const foodItems = await foodModel.find({ foodPartner: foodPartner._id })
        .sort({ _id: -1 })

    res.status(200).json({
        message:"Partner profile fetched successfully",
        foodPartner,
        foodItems
    })
}

async function getPartnerProfileById(req,res){
    const foodPartner = await foodPartnerModel.findById(req.params.id)
        .select('name address phone')

    if(!foodPartner){
        return res.status(404).json({
            message:"Food partner not found"
        })
    }

    const foodItems = await foodModel.find({ foodPartner: foodPartner._id })
        .sort({ _id: -1 })

    res.status(200).json({
        message:"Partner profile fetched successfully",
        foodPartner,
        foodItems
    })
}

module.exports = {
    createFood,
    getFoodItems,
    getPartnerProfile,
    getPartnerProfileById
}
const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const { v4: uuid } = require("uuid");
const path = require("path");

async function createFood(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a video"
            });
        }

        // Get original extension (.mp4, .mov, etc.)
        const ext = path.extname(req.file.originalname);

        // Generate unique filename with extension
        const fileName = `${uuid()}${ext}`;

        const fileUploadResult = await storageService.uploadFile(
            req.file.buffer,
            fileName
        );

        console.log("ImageKit Upload Result:", fileUploadResult);

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url
        });

        return res.status(201).json({
            message: "Food Created Successfully",
            food: foodItem
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        });
    }
}

async function getFoodItems(req, res){
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food Items fetched",
        foodItems
    })
}

module.exports = {
    createFood,
    getFoodItems
};
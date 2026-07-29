const UserModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');



async function registerUser(req, res){
    const {fullName, email, password} = req.body;
    const isUserExist = await UserModel.findOne({email});
    if(isUserExist){
        return res.status(400).json({message: "User already exists"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
        fullName,
        email,
        password: hashedPassword,
    });

    const token = jwt.sign({
        userId: user._id,
    }, process.env.JWT_SECRET);

    res.cookie("token", token);
    res.status(201).json({
        message : "User register successfully",
        user:{
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

async function loginUser(req, res){
    const {email, password} = req.body;

    const user = await userModel.findOne({email})
    if(!user){
        res.status(400).json({
            message: "Invailid email or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        res.status(400).json({
            message: "Invailid email or password"
        })
    }

    const token = jwt.sign({
        userId: user._id,
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message:"User Logged in Successfully",
        user:{
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

function logoutUser(req, res){
    res.clearCookie("token");

    res.status(200).json({
        message: "Logout Successfuly"
    })
}

async function registerFoodPartner(req, res){
    const {name, email, password} = req.body;
    const isAccountExist = await foodPartnerModel.findOne({email});
    if(isAccountExist){
        res.status(400).json({
            message: "Food partner account already exists"
        })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword,
    })

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token)

    res.status(201).json({
        message: "Food partner register successfully",
        foodPartner:{
            _id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name
        }
    })
}

async function loginFoodPartner(req, res){
    const {email , password} = req.body;
    const user = await foodPartnerModel.findOne({email});
    
    if(!user){
        res.status(400).json({
            message: "Invailid email or password",
        })
    }

    const isPasswordVailid = await bcrypt.compare(password, user.password);
    if(!isPasswordVailid){
        res.status(400).json({
            message: "Invailid email or passsword"
        })
    }

    const token= jwt.sign({
        userId: user._id
    }, process.env.JWT_SECRET);
    res.cookie("token", token);

    res.status(200).json({
        message: "User Logged in Successfully",
        user:{
            _id: user._id,
            email: user.email,
            name: user.name,
        }
    })
}

function logoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "Food partner logged out successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}
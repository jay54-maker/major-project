const express=require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const controllerUser=require("../controller/user.js");

// Get Register Form
router.get("/signup",controllerUser.getRegisterForm);

// Register User
router.post("/signup", wrapAsync(controllerUser.registerUser));

// Get Login Form
router.get("/login",controllerUser.getLoginForm);

// Login User
router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true})
,controllerUser.loginUser);

// Logout User
router.get("/logout",controllerUser.logoutUser);
module.exports=router;
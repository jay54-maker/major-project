const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedIn,isAuthor}=require("../middleware.js")
const controllerReview=require("../controller/review.js");

router.post("/",isLoggedIn,validateReview,controllerReview.createReview);

router.delete("/:reviewID",isAuthor,wrapAsync(controllerReview.deleteReview));


module.exports=router;
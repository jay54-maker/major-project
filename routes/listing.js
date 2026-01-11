const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");

const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const controllerListing=require("../controller/listing.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage })

// Index Route
router.get("/", wrapAsync(controllerListing.index));


// New Listing Route
router.get("/new",isLoggedIn,controllerListing.renderNewForm);

// Create Listing Route
 router.post("/",isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(controllerListing.createListing));

// Search Route
router.get("/search",wrapAsync(controllerListing.searchListing));

// Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(controllerListing.renderEditForm));

// Update Route
router.put("/:id",isOwner,upload.single("listing[image]"),validateListing,wrapAsync(controllerListing.updateListing));

//Show Route
router.get("/:id",wrapAsync(controllerListing.showListing));


//delete Route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(controllerListing.deleteListing));


module.exports=router;
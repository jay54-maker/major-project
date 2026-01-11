const Listing=require("./models/listing");
const ExpressError=require("./utils/Expresserror.js");
const {listingSchema}=require("./schema.js");
const {reviewSchema}=require("./schema.js");
const Review=require("./models/review.js");

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","You must be logged in to add a new listing");
       return  res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
        delete req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!res.locals.currUser&&!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the Owner");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing=(req,res,next)=>
{
let {error}=listingSchema.validate(req.body);
    if(error){
        console.log(error);
        console.log(req.body,req.file);
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError("errMsg",400);
        
        
    }
    else{
        next();
    }
    
}


module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
          throw new ExpressError("errMsg",400);
    }
    else{
        next();
    }
}

module.exports.isAuthor=async(req,res,next)=>{
    let {id,reviewID}=req.params;
    let review=await Review.findById(reviewID);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You are not the Author");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
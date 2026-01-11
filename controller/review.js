const Review=require("../models/review.js");
const Listing=require("../models/listing.js");


// Create Review
module.exports.createReview=async(req,res)=>{
    let listing=await Listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=res.locals.currUser._id;
    listing.review.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success","Successfully made a review");
    res.redirect(`/listings/${listing.id}`);

}

// Delete Review
module.exports.deleteReview=async(req,res)=>{
    let {id,reviewID}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{review:reviewID}});
    await Review.findByIdAndDelete(reviewID);
    req.flash("success","Successfully deleted a review");
    res.redirect(`/listings/${id}`);
}
const mongoose=require("mongoose");
const Review=require("./review.js");
let listingSchema=new mongoose.Schema({
title:{
    type:String,
    required:true,
},
description:{
    type:String
},
image:{
    url:String,
    filename:String,
},
price:{
    type:Number
},
location:{
    type:String
},
country:{
    type:String
},
review:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review",
    },
],
owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
},
geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  category:{
    type:String,
    required:true,
    enum:["Iconic Cities","Castles","Camping","Farms","Mountains","Arctic"]
  }
});

listingSchema.post("findByIdAndDelete",async(listing)=>{
    if(listing)
    {
 await Review.deleteMany({_id:{$in:listings.review}});
    }
   
})
let Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;
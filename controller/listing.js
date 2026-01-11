const Listing=require("../models/listing");


module.exports.index=async (req,res)=>{
const allListing=await Listing.find({});
res.render("listing/index.ejs",{allListing});
}

module.exports.renderNewForm=(req,res)=>{
   res.render("listing/new.ejs");
}

module.exports.createListing=async(req,res,next)=>{
    
  const newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    let url=req.file.path;
    let filename=req.file.filename;
    newListing.image={url,filename};

    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(newListing.location)}&apiKey=c31e7b16b462420c95438734e013e307`,
      {
        method: "GET"
      }
    );

    const result = await response.json();
if(result.features && result.features.length > 0) {
newListing.geometry=result.features[0].geometry;
}


 let savedListing= await newListing.save();
  
    req.flash("success","Successfully made a new listing");
    res.redirect("/listings");
};

module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    let partiList= await Listing.findById(id);
if(!partiList){
    req.flash("error","Listing not found");
    res.redirect("/listings");
}
else{
    let originalUrl=partiList.image.url;
    originalUrl=originalUrl.replace("/upload","/upload/w_250");
res.render("listing/edit.ejs",{partiList,originalUrl});
}
}

module.exports.updateListing=async(req,res)=>{
    
    let {id}=req.params;
    let upList=await Listing.findByIdAndUpdate(id,req.body.listing,{runValidators:true,new:true});
    if(typeof req.file !=="undefined"){
 let url=req.file.path;
    let filename=req.file.filename;
    upList.image={url,filename};
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(upList.location)}&apiKey=c31e7b16b462420c95438734e013e307`,
      {
        method: "GET"
      }
    );

    const result = await response.json();
if(result.features && result.features.length > 0) {
upList.geometry=result.features[0].geometry;
    await upList.save();
    }
        req.flash("success","Successfully updated a listing");
    res.redirect(`/listings/${id}`);
}
}

module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const List1=await Listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
    if(!List1){
          req.flash("error","Listing not found");
          res.redirect("/listings");
    }
    else{
        res.render("listing/show.ejs",{List1});
 }
   
}

module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
        req.flash("success","Successfully Deleted a listing");
    res.redirect("/listings");
}

module.exports.searchListing=async(req,res,next)=>{
    const {category}=req.query;
    const filteredListings=await Listing.find({$or: [
      { title: { $regex: category, $options: "i" } },
      { location: { $regex: category, $options: "i" } },
      { country: { $regex: category, $options: "i" } },
        { category: { $regex: category, $options: "i" } }
    ]});
    if(filteredListings.length===0){
        req.flash("error","No listings found matching that category");
        return res.redirect("/listings");
    }
    res.render("listing/search.ejs",{filteredListings,category});

}
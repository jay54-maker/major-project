const mongoose = require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

main()
.then(()=>{
    console.log("connected to database");
    
})
.catch((err)=>{
    console.log(err);
})


async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
};




const fetch = require("node-fetch");   // npm install node-fetch
async function getGeometry(location) {
  const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=c31e7b16b462420c95438734e013e307`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.features || data.features.length === 0) {
    throw new Error("Location not found: " + location);
  }

  return data.features[0].geometry;
}

const initDB = async () => {
  await Listing.deleteMany({});

  for (let listing of initData.data) {
    const geometry = await getGeometry(listing.location);

    await Listing.create({
      ...listing,
      owner: "696372b22b9e72cde95bbee5",
      geometry,
      category: "Iconic Cities"   
    });

    console.log("Added:", listing.location);
  }

  console.log("Database initialized with geocoded data");
};

 initDB();
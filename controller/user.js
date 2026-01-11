const User=require("../models/user.js");

module.exports.getRegisterForm=async(req,res)=>{
res.render("users/signup.ejs");
}

module.exports.registerUser=async(req,res)=>{
   try{
     let { username,email,password }=req.body;
    const newUser= new User({username,email});
  const registerUser= await  User.register(newUser,password);
 ;
  req.login(registerUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","Logged in successfully");
    res.redirect("/listings");

  })
   }
   catch(e){
    req.flash("error",e.message);
    res.redirect("/signup");
   }

}

module.exports.getLoginForm=async(req,res)=>{
    res.render("users/login.ejs");
}

module.exports.loginUser=async (req,res)=>{
    req.flash("success","Welcome back to WanderStay");
     res.redirect(res.locals.redirectUrl || "/listings");
}

module.exports.logoutUser=async(req,res)=>{
req.logout((err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","Logged out successfully");
    res.redirect("/listings");
})
}
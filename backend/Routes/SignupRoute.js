const bcrypt=require("bcrypt");

app.post("/signup", async(req,res)=>{

const {fullname,email,password}=req.body;

const exist=await User.findOne({email});

if(exist){

return res.status(400).json({
message:"Email already exists"
});

}

const hash=await bcrypt.hash(password,10);

const user=new User({

fullname,
email,
password:hash

});

await user.save();

res.json({
message:"Signup Successful"
});

});
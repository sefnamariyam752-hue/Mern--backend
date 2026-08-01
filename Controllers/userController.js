const User = require("../Models/user");

const signupUser = async (req,res)=>{
    try{
        const {fullName,email,phone,gender,age,danceStyle,password,confirmPassword} = req.body;
        const newUser = new User({
            fullName,
            email,
            phone,
            gender,
            age,
            danceStyle,
            password,
            confirmPassword
        });
        const savedUser = await newUser.save();

        res.status(207).json({
            message:"User Register Sucessfully",
            data:savedUser,
        });
    }
    catch(error){
        res.status(400).json({
            message:"User not registered sucessfully",
            error:error.message,
        });
    }
};

module.exports = {
    signupUser,
}
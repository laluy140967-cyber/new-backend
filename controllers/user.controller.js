import { User } from "../models/user.model.js";
import { sendResponse, sendError } from "../utils/response.js";
import mongoose from "mongoose";


// SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, email, mobile, pass, role } = req.body;

    if (!name || !email || !pass || !mobile || !role) {
      return sendError( res, "All fields are required",400);
    }

    const existuser = await User.findOne({ email });

    if (existuser) {
      return sendError( res," Email already exists", 409)
    }

    const newuser = new User({
      name,
      email,
      mobile,
      password: pass,
      role,
    });

    await newuser.save();

    return sendResponse( res,{
      message:"user create succesfully",
      data:newuser
    })
  } catch (error) {
    return sendError(res,"server error",500,error.message);
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email || !pass) {
      return sendError(res, "All fields are required", 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
      return sendError(res, "Email not registered", 404);
    }

    // ❌ simple comparison (not secure)
    if (user.password !== pass) {
      return sendError(res, "Invalid password", 401);
    }

    // password hide karna
    const { password, ...userData } = user._doc;

    return sendResponse(res, {
      message: "Login successful",
      data: userData
    });

  } catch (error) {
    return sendError(res, "Server error", 500, error.message);
  }
};





export const getAllUser = async (req, res) => {
  try {
    const alluser = await User.find();

    if (!alluser.length) {
      return sendError(res, "No user found", 404);
    }

    return sendResponse(res, {
      message: "Users fetched successfully",
      data: alluser
    });

  } catch (error) {
    return sendError(res, "Server error", 500, error.message);
  }
};



export const completeProfile = async (req,res) => {
  try{
        const userId = req.params.id;

        const{
          bio,
          profileUrl,
          gendar,
          dob,
          skills,
          interests,
          address
        }= req.body;


        const user = await User.findById(userId);

        if(!user){
          return sendError(res,"User not found,404")
        }


         if(bio!==undefined) user.bio = bio;
         if(profileUrl!==undefined) user.profileUrl = profileUrl;
         if(gendar!==undefined) user.gendar = gendar ;
         if(dob!==undefined) user.dob = dob;
         if(skills!==undefined) user.skills = skills;
         if(interests!==undefined) user.interests = interests;


         if(address){
          user.address ={
  
            ...user.address,
            ...address
          };
         }  

         await user.save();

         return sendResponse(res,{
          message:"profile update succesfully",
          data:user
         });
        } 
        catch(error){
          return sendError(res,"server error",500, error.message)
        }
  };


 
export const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Remove restricted fields
    const { email, mobile, ...updateData } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isActive } = req.body;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    // Validate input
    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `User ${isActive ? "activated" : "deactivated"} successfully`,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
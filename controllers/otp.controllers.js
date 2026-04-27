import {Otp} from "../models/otp.model.js";
import { generateOtp } from "../utils/generateOtp.js";

export const sendOtp = async (req, res) => {
  try {
    const { sendBy, sendFrom, sendFor } = req.body;

    if (!sendBy || !sendFrom) {
      return res.json({
        success: false,
        message: "sendBy and sendFrom are required"
      });
    }

    const existingUser = await User.findOne({ email: sendBy });

    if (!existingUser) {
      return res.json({
        success: false,
        message: "user not found"
      });
    }

    const otp = generateOtp(6);
    const expiryAt = new Date(Date.now() + 5 * 60 * 1000);

    const otpDoc = await Otp.create({
      sendBy,
      sendFrom,
      sendFor,
      otp,
      expiryAt
    });

    console.log("Generated OTP");

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      data: otpDoc
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyOtp = async ( req,res)=>{
    try{
        const{ sendBy,sendFrom,sendFor,otp} = req.body;

        if(!sendBy || !sendFrom ||!otp){
            return res.json({
                success:false,
                message:"sendBy ,sendfrom are required and otp are required"
            });
        }

        const otprecord =await Otp.findOne({sendBy,sendfrom,sendFor})

        if(!otprecord){
             return res .json({
                status:false,
                message:"otp not found"
             })
        }

        
         if(otprecord.expiryAt < Date.now()){
             
             return res .json({
                status:false,
                message:"otp expire"
             })
         }


         if(otprecord.otp!==otp){
            return res.json({
                status:false,
                message:"wrong otp"
            })
         }


           const user = await user .findone({email:sendBy});
           if(!user){
             return res.json({
                status:false,
                message:"user not found"
            })
           }


           if(user.isEmailverified==true){
                return res.json({
                status:false,
                message:"email is already verfied"
            })
           }

           user.isEmailverified=true;
           user.save();

         

       

        res.status(200).json({
            success:true,
            message:"OTP verify succesfully",
            
        })


    }
    catch(error){
        res.status(500).json({
          success:false,
          message:"error message",
        });
    }
};
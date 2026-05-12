
const { ApiResponse } = require("../Utils/apiResponse");
const { apiError } = require("../Utils/apiErrorResponse");
const userModel = require("../Model/User.Model");
const { emailValidator, passwordChecker, numberChecker } = require("../Helpers/helpers");
const { encryptPassword, decryptedPassword } =require("../Helpers/bcrypt");
const {sendEmail} = require("../Helpers/nodemailer");
const {otpGenerator} = require("../Helpers/otpGenerator");
const {generateToken} =require("../Helpers/jwtToken");

 
// const {emailTemplate} = require("../Helpers/Template")
const registration = async (req, res) =>{
    try{
        const {firstName, email, phoneNumber, password} = req.body;
        if(!firstName || !email || !phoneNumber || !password){
            return res.status(401).json(new apiError(false, `Registration creadential Missing !!`, 401, null))
        }
        if (!emailValidator(email) || !passwordChecker(password) || !numberChecker(phoneNumber)) {
            return res.status(401).json(new apiError(false, `Email formate or Password or Phone Number invalid !!`, 401, null))
        }   
        
        const hashPassword = await encryptPassword(password);
        const otp = otpGenerator(); 
        
        
        
        // send a verification email to user
       const sendEmailInfo = await sendEmail(email, otp, firstName); 
       console.log(sendEmailInfo);
       
      //  if(!sendEmailInfo?.length){
      //   return res.status(501).json(new apiError(false, `failed to send verification email`, 501, null));
      //  }
      
       const otpExpireTime = new Date().getTime() + 10 * 60* 1000;

      //save the user info of database
      const saveUserInfo = await userModel.create({
        firstName: firstName, 
        email: email, 
        phoneNumber: phoneNumber,  
        password: hashPassword,
        otp: otp,
        otpExpireTime: otpExpireTime,
      }); 
      if(saveUserInfo){
        return res.status(200).json(new ApiResponse(false, "User Registration Successfull", 200, saveUserInfo))
      }
      
    }catch (error){
        return res.status(501).json(new apiError(false, `error from registration controller ${error}`, 501, null))
    }
}

// Login Controller
const login = async (req, res) =>{
  try {
    const {emailorPhone, password} = req.body;
    const isRegisterUser = await userModel.findOne({$or: [{email: emailorPhone}, {phoneNumber: emailorPhone}]})
     
     if(!isRegisterUser){
      return res.status(401).json(new apiError(false, "You are not Sign Up!!", 401, null))
     }
    const isPasswordRight = await decryptedPassword(password, isRegisterUser.password);
   
    if(!isPasswordRight){
      return res.status(401).json(new apiError(false, "Your password or email wrong!!", 401, null))
    }

      const tokenPayload = {
        id: isRegisterUser._id, phone: isRegisterUser.phoneNumber, email: isRegisterUser.email
      }
    // make token
    const token = await generateToken(tokenPayload);
      if (token) {
        return res.status(200).cookie('token', token, {http: true, secure: true})
        .json(new ApiResponse(false, "User login Successfull", 200, {token : `Bearar ${token}`, name: isRegisterUser.firstName, email: isRegisterUser.email}))
      }
      
  } catch (error) {
    return res.status(501).json(new apiError(false, `error from login controller ${error}`, 501, null))
  }
}

// Verify otp
const verifyOtp = async (req, res)=>{
  try {
    const {email, otp} = req.body;
    if(!email || !otp){
      return res.status(401).json(new apiError(false, "Your email or otp missing!!", 401, null))
    }
    const checkIsUserAlreadyRegister = await userModel.findOne({email: email});
    if (checkIsUserAlreadyRegister) {
      if (checkIsUserAlreadyRegister.otp === otp && new Date().getTime() <= checkIsUserAlreadyRegister.otpExpireTime) {
        // remove Otp and OtpExpireTime removed from database 
        checkIsUserAlreadyRegister.otp = null;
        checkIsUserAlreadyRegister.otpExpireTime =null;
        checkIsUserAlreadyRegister.isVerified =true;
        await checkIsUserAlreadyRegister.save();
        return res.status(200)
        .json(new ApiResponse(false, "User Verified Successfull", 200, null))
      }
      else{
        checkIsUserAlreadyRegister.otp = null;
        checkIsUserAlreadyRegister.otpExpireTime =null; 
        await checkIsUserAlreadyRegister.save();
         return res.status(401)
          .json(new ApiResponse(false, "Otp time Expired", 200, null))
      }
    }
  } catch (error) {
    return res.status(501).json(new apiError(false, `error from Verify Otp controller ${error}`, 501, null))
  }
}

// Recent Otp
const resendOtp =  async (req, res) =>{
  try {
    const {email} = req.body;
    const isRegisterUser = await userModel.findOne({email});
    if(!isRegisterUser){
      return res.status(501).json(new apiError(false, `email not found`, 501, null))
    }
    // Generate new otp
    const otp = otpGenerator();
    // now send email
   const sendEmail = await sendEmail(email, otp, "resendOtp");
   if (sendEmail) {
    isRegisterUser.otp =otp;
    isRegisterUser.otpExpireTime =new Date().getTime() + 10 *60 *60 *1000;
    await  isRegisterUser.save();
    return res.status(200)
        .json(new ApiResponse(false, "Otp resend successfull check email", 200, null))
   }
   return res.status(501).json(new apiError(false, `Otp resend failed!!`, 501, null))
  } catch (error) {
    return res.status(501).json(new apiError(false, `error from resend Otp controller ${error}`, 501, null))
  }
}

// Forgot password 
const forgotpassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res
        .status(401)
        .json(
          new apiError(
            false,
            `forgotpassword password  credential Missing!! `,
            401,
            null
          )
        );
    }

    const finduser = await usermodel.findOne({ email: email });
    if (!finduser) {
      return res.status(301).redirect("http://localhost:5173/login");
    }

    // send a verification to user
    const resetEmailinfo = await resetEmail(email, finduser.firstName);
    if (!resetEmailinfo?.length) {
      return res
        .status(501)
        .json(
          new apiError(false, "Failed to send Verification Eamil", 501, null)
        );
    }
  } catch (error) {
    return res
      .status(501)
      .json(
        new apiError(
          false,
          `Error from forgot password controller  ${error}`,
          501,
          null
        )
      );
  }
};
// Reset password controller
const resetPassword = async (req, res) =>{
  try {
    const {email, password, confirmPassword} =req.body;

            // validation the user input
    if(!email || !password || !confirmPassword){
      return res.status(401).json(new apiError(false, `Reset password credential missing!!`, 401, null))
    }
   if(password !== confirmPassword){
    return res.status(401).json(new apiError(false, `Password and ConfirmPassword dose not match!!`, 401, null))
   };

              //Email Validator chek email right or wrong
    if(!emailValidator(email)){
      return res.status(401).json(new apiError(false, `Reset password credential missing!!`, 401, null))
    }


                // now search the email in database
    const user = await userModel.findOne({email: email})
    if(!user){
      return res.status(401).json(new apiError(false, `User not found try actual email!!`, 401, null))
    };

                // now encrypt the new password
    const newEncryptedpassword = await encryptPassword(password);
    user.password = newEncryptedpassword;
    user.save();
    return res.status(200)
        .json(new ApiResponse(false, "Reset Password Successfully", 200, null))

  } catch (error) {
    return res.status(501).json(new apiError(false, `error from reset password controller ${error}`, 501, null))
  }
}
module.exports = { registration, login, verifyOtp, resendOtp, forgotpassword, resetPassword };


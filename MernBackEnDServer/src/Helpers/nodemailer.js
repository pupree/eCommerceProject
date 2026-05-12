const nodemailer = require("nodemailer");
const {emailTemplate} = require("../Helpers/Template")
// configure nodemailer
const transporter = nodemailer.createTransport({
    service: "gmail",
    // secure: false, 
    auth: {
      user: process.env.HOST_MAIL,
      pass: process.env.APP_PASSWORD,
    },
  });

//   MAKE A EMAIL SEND FUNCTION
const sendEmail = async (email, otp, firstName="mern2307") =>{
    try {
        const info = await transporter.sendMail({
            from: 'ES MERN 2307👻',
            to: email, 
            subject: "verification email ✔", 
            html: emailTemplate(otp, `http://localhost:5173/verifyOtp/${email}`, firstName), 
          });
         
          const{accepted} = info;
          return accepted;
    } catch (error) {
        console.log("error from nodemailer", error);
        
    }
}

module.exports = {sendEmail}
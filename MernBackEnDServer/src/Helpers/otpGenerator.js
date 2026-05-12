const { aleaRNGFactory } = require("number-generator");

const otpGenerator = () =>{
    try {
       const otp = aleaRNGFactory(new Date())
       return otp.uInt32().toString().slice(0, 4);
      
       
    } catch (error) {
        console.log("error from otp generator function", error);
        
    }
}

module.exports = {otpGenerator}
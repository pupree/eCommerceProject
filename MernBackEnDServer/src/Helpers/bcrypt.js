
const bcrypt = require('bcrypt');
const encryptPassword = async (plainPassword) =>{
    try {
       const hashPassword = await bcrypt.hash(plainPassword, 10);
       return hashPassword;
       
    } catch (error) {
        console.log("Error from encryptPassword", error);
        
    }
}
 
const decryptedPassword = async(plainPassword, encryptedPass) =>{
    try {
       return await bcrypt.compare(plainPassword, encryptedPass);
    } catch (error) {
        console.log("Error from decryptedPassword", error);
    }
}


module.exports = { encryptPassword, decryptedPassword };
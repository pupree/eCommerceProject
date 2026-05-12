const emailValidator = (email) =>{
    const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return emailRegex.test(email.toLowerCase());
}

const passwordChecker = (password) =>{
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/;
    return passwordRegex.test(password);
}
const numberChecker = (phoneNumber) =>{
    const bdNumberRegex = /^(?:(?:\+|00)88|01)?\d{11}$/;
    return bdNumberRegex.test(phoneNumber)
}


module.exports = { emailValidator, passwordChecker, numberChecker }


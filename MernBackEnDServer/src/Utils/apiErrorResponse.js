class apiError{
    constructor (error = true, message, status = 404, data =null){
        this.error = error;
        this.message = message;
        this.status =  status;
        this.data =data;
    }
}

module.exports = { apiError }
class AppError extends Error {
    constructor(message,statusCode){
        super(message)

        this.message = message
        this.statusCode = statusCode 
    }
}

class ValidationError extends Error {
    constructor (message ){
        super(message)
        this.name = 'ValidationError'
    }
}

class AuthonticationError extends Error  {
    constructor (message){
        super(message)
        this.name = "AuthonticationError"
    }
}

export{
    AppError,
    ValidationError,
    AuthonticationError,
}
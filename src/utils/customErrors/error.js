class AppError extends Error {
    constructor(message,statusCode){
        super(message)

        this.message = message
        this.statusCode = statusCode 
    }
}

class ValidationError {
    constructor (message ){
        super(message)
        this.name = 'ValidationError'
    }
}

class AuthonticationError {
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
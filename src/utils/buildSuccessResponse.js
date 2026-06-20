export default class BuildSuccessResponse {
    constructor(message,data = null){
        this.message = message
        this.data = data
        this.success = true
    }
}

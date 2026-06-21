import logger from "../../config/logger.js"
import LinkService from "./link.service.js"
import BuildSuccessResponse from "../../utils/buildSuccessResponse.js"

export default class LinkController {
    constructor() {
        this.linkService = new LinkService()
    }

    async CreateLinkController(req, res) {
        let result = await this.linkService.CreateLink(req.body,req.user)

        // logger.info(result)

        return res.status(201).json(new BuildSuccessResponse('Link created successfuly',result))
    }

    async GetLinkController(req,res){
        let result = await this.linkService.GetLinkService(req.params.id)

        return res.status(200).json(new BuildSuccessResponse('Link fetched successfuly',result))
    }

    
}
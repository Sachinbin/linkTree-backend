import linkModel from "../../models/link.model.js"
import { ValidationError } from "../../utils/customErrors/error.js"

export default class LinkService {


    async CreateLink(data, user) {
        let { userId, title, url, description } = data

        if (!title || !url) {
            throw new ValidationError('All field are required')
        }

        let link = await linkModel.create({
            userId: user._id,
            title,
            url,
            description
        })

        return link
    }


    async GetLinkService(id) {
        const result = await linkModel.find({userId:id})
        
        return result;
    }
}
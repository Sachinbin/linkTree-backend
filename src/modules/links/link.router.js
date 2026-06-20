import express from 'express'
import authMiddleware from '../../middleware/authMiddleware.js'
import LinkController from './link.controller.js'


const router = express.Router()
const linkController = new LinkController()

router.post('/',authMiddleware,linkController.CreateLinkController.bind(linkController))
router.get('/:id',linkController.GetLinkController.bind(linkController))

export default  router;
import {Router} from 'express'
import {getRequests,createRequest,updateStatus,deleteRequest} from '../controllers/requests.controller'
import {middleware} from '../middleware/middleware'

const router=Router()

router.get('/',middleware,getRequests)
router.post('/add',middleware,createRequest)
router.delete('/delete/:id',middleware,deleteRequest)
router.put('/update',middleware,updateStatus)

export default router
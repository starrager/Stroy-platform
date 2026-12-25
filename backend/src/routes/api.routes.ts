import {Router} from 'express'
import {getRequests,createRequest,updateStatus,deleteRequest,getProjects,getTechnic,getWorkers,createObject,createTechnic,createWorder} from '../controllers/requests.controller'
import {middleware} from '../middleware/middleware'

const router=Router()

router.get('/',middleware,getRequests)
router.get('/projects',middleware,getProjects)
router.get('/equipment',middleware,getTechnic)
router.get('/users',middleware,getWorkers)

router.post('/add',middleware,createRequest)
router.post('/projects',middleware,createObject)
router.post('/equipment',middleware,createTechnic)
router.post('/users',middleware,createWorder)

router.delete('/delete/:id',middleware,deleteRequest)
router.put('/update',middleware,updateStatus)

export default router
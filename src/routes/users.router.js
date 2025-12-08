import { Router } from 'express';
import uploader from '../utils/uploader.js';
import usersController from '../controllers/users.controller.js';

const router = Router();

router.get('/',usersController.getAllUsers);

router.get('/:uid',usersController.getUser);
router.post('/:uid/documents', uploader.array('documents'), usersController.uploadDocuments);
router.put('/:uid',usersController.updateUser);
router.delete('/:uid',usersController.deleteUser);


export default router;
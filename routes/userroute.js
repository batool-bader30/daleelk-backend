import { Router } from 'express';
import {
  getUsers,
  createUser,
  updateUserinfo,
  updatepassword,
  deletuser
} from '../controllers/usercontroller.js';

const router = Router();

router.get('/getUsers', getUsers);
router.post('/createUser', createUser);
router.put('/updateUserinfo', updateUserinfo);
router.put('/updatepassword', updatepassword);
router.delete('/deletuser', deletuser);

export default router;

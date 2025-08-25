import { Router } from 'express';
import {
  createReview,
  getreviewbyplace,
  deletereview,
  updatereview
} from '../controllers/reviewController.js';

const router = Router();

router.post('/createReview', createReview);
router.get('/getreviewbyplace', getreviewbyplace);
router.delete('/deletereview', deletereview);
router.put('/updatereview', updatereview);


export default router;

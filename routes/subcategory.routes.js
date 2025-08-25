import { Router } from 'express';
import {
  createSubCategory,
  getSubCategoriesByCategory,
  deleteSubCategory
} from '../controllers/subcategory.controller.js';

const router = Router();

router.post('/createSubCategory', createSubCategory);
router.get('/getSubCategoriesByCategory', getSubCategoriesByCategory);
router.delete('/deleteSubCategory', deleteSubCategory);

export default router;

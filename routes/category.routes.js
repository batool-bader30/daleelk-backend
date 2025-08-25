import { Router } from 'express';
import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
} from '../controllers/category.controller.js';

const router = Router();

router.post('/createCategory', createCategory);
router.get('/getAllCategories', getAllCategories);
router.put('/updateCategory', updateCategory);
router.delete('/deleteCategory', deleteCategory);

export default router;

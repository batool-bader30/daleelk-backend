import SubCategory from '../model/SubCategory.js';
import Category from '../model/Category.js';

export const createSubCategory = async (req, res) => {

    const { name, categoryname } = req.body;
  try {

    const categoryExists = await Category.findOne({name:categoryname});
    if (!categoryExists) {
      return res.status(400).json({ message: 'Category not found' });
    }
    const s = new SubCategory({ name, category: categoryname });

    await s.save();

    res.status(200).json({message:"subcategory added successfully",name:name});
  } catch (error) {
    res.status(500).json({ error:error.message });
  }
};


export const getSubCategoriesByCategory = async (req, res) => {
  try {
    const { category: categoryname } = req.query;
    if (!categoryname) {
      return res.status(400).json({ message: 'Category name is required' });
    }
    const subCategories = await SubCategory.find({ category: categoryname })
    res.status(200).json(subCategories);
  } catch (error) {
    res.status(500).json({ error:error.message});
  }
};


export const deleteSubCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const deleted = await SubCategory.findOneAndDelete({name:name});
    if (!deleted) {
      res.status(400).json({ message: 'Subcategory not found' });
    }
    res.status(200).json({ message: 'Subcategory deleted successfully' });
  } catch (error) {
    res.status(500).json({ error:error.message});
  }
};

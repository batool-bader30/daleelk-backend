import Category from '../model/Category.js';

export const createCategory = async (req, res) => {
  try {
    const { name ,image} = req.body;
    const category = await Category.create({ name,image });
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name,image } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(
      {name:req.query.name},
      { name:name,image:image },
      { new: true }
    );
    if (!updatedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  const {name}=req.body;
  try {
    const deletedCategory = await Category.findByIdAndDelete(name);
    if (!deletedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }
    else{
    res.status(200).json({ message: 'Category deleted successfully' });}
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

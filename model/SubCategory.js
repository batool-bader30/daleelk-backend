import mongoose from 'mongoose';

const subCategorySchema = new mongoose.Schema({
  name: {type: String,required: true, unique: true},
category: { type: String, required: true }
});

export default mongoose.model('SubCategory', subCategorySchema);

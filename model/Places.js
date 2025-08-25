import mongoose from "mongoose";

const PlaceSchema = new mongoose.Schema(
  {
    ID: { type: String, required: true },

    Name: { type: String, required: true },

    email: { type: String, required: true, unique: true, lowercase: true },

    fullAdress: { type: String, required: true },

    phonenumber: { type: String, required: true },

    description: { type: String, required: true },

    available: { type: Boolean, required: true },
    
    category: {type: mongoose.Schema.Types.ObjectId,ref: "Category",required: true,},
    
    subcategory: {type: mongoose.Schema.Types.ObjectId,ref: "SubCategory",required: true},

  },

  { timestamps: true }
);

export default mongoose.model("Places", PlaceSchema);
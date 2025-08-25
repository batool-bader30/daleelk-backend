import mongoose from 'mongoose';

const PlaceImageSchema = new mongoose.Schema({

  places_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Places',required: true },

  image_url: {type: String,required: true },

  uploaded_at: {type: Date,default: Date.now }
});

export default mongoose.model('PlaceImages', PlaceImageSchema);

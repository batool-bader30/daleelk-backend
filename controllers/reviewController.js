import Review from '../model/Review.js';
import Place from '../model/Places.js';

export const createReview = async (req, res) => {
  const { placeId, userEmail, rating, comment } = req.body;

  try {
    const placeExists = await Place.findById(placeId);
    if (!placeExists) {
      return res.status(400).json({ message: 'Place not found' });
    }
    const review = new Review({ placeId, userEmail, rating, comment });
    await review.save();

    res.status(200).json({ message: 'Review added successfully', review });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
 export const getreviewbyplace=async (req,res)=>{
    try {
    const placerevew = await Review.findOne({placeId:req.query.placeId});
    if (!placerevew) {
      return res.status(400).json({ message: 'Place not found' });
    }
    res.status(200).json(placerevew);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
 };

 export const deletereview=async(req,res)=>{
    const{id}=req.body;
try{
    const deleted= await Review.findByIdAndDelete(id)
    if(!deleted){
        return res.status(400).json({ message: 'review not found' });
    }
    else{
     return res.status(200).json({message:"review deleted successfully"});}
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
 };

 export const updatereview=async (req,res)=>{
const {id,rating,comment}=req.body;
try{
const updated=await Review.findByIdAndUpdate(id,{rating:rating,comment:comment},{new:true});
if(!updated){
    return res.status(400).json({ message: 'review not found' });
    }
    res.json({message:"review updated successfully"});
  } catch (error) {
    res.status(500).json({ error: err.message });
  }

 };
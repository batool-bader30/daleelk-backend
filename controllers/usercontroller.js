import User from '../model/user.js';
import bcrypt from 'bcrypt';

export const getUsers = async (req, res) => {
  try {
    const user = await User.findOne({email:req.query.email});
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const createUser = async (req, res) => {
  
    const { name, email, password ,phonenumber} = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user =  User({name,email,passwordHash,phonenumber});
      await user.save();
   res.status(200).json({ Msg: "user has been successfully added", email:email});

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


export const updateUserinfo = async (req, res) => {
  const {name,email,phonenumber}=req.body;
  try {
   const updated=await User.findOneAndUpdate({email:req.query.email},{name, email,phonenumber},{new:true});
    if (updated) {
      res.status(200).json({ Msg: "User has been successfully updated", email: updated.email });
    } else {
      res.status(404).json({ Msg: "User was not found", email: queryEmail });
    }
  } catch (err) {
    res.status(500).json({error: err.message });
  }
};


export const updatepassword = async (req, res) => {
  const {email, password}=req.body;
  try {
   const updated=await User.findOneAndUpdate({email:email},{password:password},{new:true});
    if(updated){
      res.status(200).json({ Msg: "password has been successfully updated", email:email });
}
else{
  res.status(404).json({ Msg: "password was not updated", error: err.message ,email:email});
}}
catch (err) {
    res.status(500).json({ error: err.message });
  
  }
};


export const deletuser=async(req,res)=>{
  const {email}=req.body;
  try{
const deleted= await User.findOneAndDelete({email});
if(deleted){
      res.status(200).json({ Msg: "user has been successfully deleted", email });

}
else{
  res.status(404).json({ Msg: "user was not found", error: err.message });
}}
catch (err) {
    res.status(500).json({ Msg: "user was not added", error: err.message });
 
  }
};
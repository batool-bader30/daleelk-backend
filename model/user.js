import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  phonenumber:{type: String,match: [/^\+962[0-9]{9}$/, 'Invalid phone number']
 }
});

export default mongoose.model('User', userSchema);

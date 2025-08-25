import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import userroute from './routes/userroute.js';
import categoryRoutes from './routes/category.routes.js';
import subcategoryRoutes from './routes/subcategory.routes.js';
import PlacseRoutes from './routes/PlacseRoutes.js';
import Reviewroute from './routes/reviewroute.js';  

dotenv.config();

const app = express();
app.use(express.json());

app.use('/jordan', userroute);
app.use('/jordan', categoryRoutes);
app.use('/jordan', subcategoryRoutes);
app.use('/jordan', PlacseRoutes);
app.use('/jordan', Reviewroute);

const PORT = process.env.PORT || 5000;

// التعديل: جعل السيرفر يستمع على كل الواجهات
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error(err));

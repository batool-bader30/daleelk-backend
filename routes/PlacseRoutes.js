import express, { Router } from "express";

import {
  AddPlaces,
  getPlaces,
  deletePlaces,
  UpdatePlaces,
} from "../controllers/place.controller.js";

const router = express.Router();

router.post("/AddPlaces", AddPlaces);
router.get("/getPlacse", getPlaces);
router.delete("/deletePlaces", deletePlaces);
router.put("/UpdatePlaces", UpdatePlaces);

export default router;

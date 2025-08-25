import Places from "../model/Places.js";
import PlaceImages from "../model/Images.js"

export const AddPlaces = async (req, res) => {
  const {
    ID,
    Name,
    email,
    fullAdress,
    phonenumber,
    description,
    available,
    category,
    subcategory,
  } = req.body;

  try {
    const places = new Places({
      ID,
      Name,
      email,
      fullAdress,
      phonenumber,
      description,
      available,
      category,
      subcategory,
    });

    await places.save();

    res
      .status(201)
      .json({ Msg: "Places has been added successfully.", ID: places.ID });
  } catch (err) {
    res.status(500).json({ msg: "Places was not added ", error: err.message });
  }
};

export const getPlaces = async (req, res) => {
  try {
    const places = await Places.find({ ID: req.query.ID })
      .populate("category")
      .populate("subcategory");

    const placeIds = places.map(places => places._id);

     const images = await PlaceImages.find({ places_id:  { $in: placeIds }  });

   res.status(200).json({ places, images });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}; 

export const deletePlaces = async (req, res) => {
  try {
    const { ID } = req.body;

    const deleted = await Places.findOneAndDelete({ ID });

    if (deleted) {
      res.status(200).json({ msg: "The place has been deleted" });
    } else {
      res.status(404).json({ msg: "Place not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const UpdatePlaces = async (req, res) => {
  try {
    const {
      ID,
      Name,
      email,
      fullAdress,
      phonenumber,
      description,
      available,
      category,
      subcategory,
    } = req.body;
    const Updated = await Places.findOneAndUpdate(
      { ID },
      {
        Name,
        email,
        fullAdress,
        phonenumber,
        description,
        available,
        category,
        subcategory,
      },
      { new: true }
    );
    if (Updated) {
      res.status(200).json({ msg: "The place has been Updated" });
    } else {
      res.status(404).json({ msg: "Place not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

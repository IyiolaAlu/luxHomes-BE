const House = require("../models/houseModel");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API,
  api_secret: process.env.CLOUD_SECRET,
});

exports.getAllHouse = async (req, res, next) => {
  try {
    const house = await House.find();

    res.status(200).json(house);
  } catch (error) {
    next(error);
  }
};

exports.getHouse = async (req, res, next) => {
  const id = req.params.id;
  try {
    const house = await House.findById(id).populate(
      "comments.user",
      "firstName lastName",
    );
    if (!house) {
      const error = new Error("House not found");
      error.status = 404;
      return next(error);
    }
    res.status(200).json(house);
  } catch (error) {
    next(error);
  }
};

exports.postHouse = async (req, res, next) => {
  const {
    title,
    address,
    location,
    description,
    price,
    bedrooms,
    bathrooms,
    area,
    image,
  } = req.body;
  const userId = req.user.id;

  try {
    let imageUrl = "";

    if (image) {
      const uploadResult = await cloudinary.uploader.upload(image, {
        resource_type: "image",
      });
      imageUrl = uploadResult.secure_url;
    }
    const house = await House.create({
      title,
      address,
      location,
      description,
      price,
      bedrooms,
      bathrooms,
      area,
      image: imageUrl,
      userId,
    });
    res.status(201).json(house);
  } catch (error) {
    next(error);
  }
};

exports.deleteHouse = async (req, res, next) => {
  const id = req.params.id;
  try {
    const house = await House.findByIdAndDelete(id);
    if (!house) {
      const error = new Error("House not found");
      error.status = 404;
      return next(error);
    }
    res.status(200).json({ message: "House details deleted successfully" });
  } catch (error) {
    next(error);
  }
};

exports.updateHouse = async (req, res, next) => {
  const id = req.params.id;
  const {
    title,
    address,
    location,
    description,
    price,
    bedrooms,
    bathrooms,
    area,
    image,
  } = req.body;
  try {
    let imageUrl = "";
    if (image) {
      const uploadResult = await cloudinary.uploader.upload(image, {
        resource_type: "image",
      });
      imageUrl = uploadResult.secure_url;
    }

    const updateData = {
      title,
      address,
      location,
      description,
      price,
      bedrooms,
      bathrooms,
      area,
    };

    if (imageUrl) {
      updateData.image = imageUrl;
    }
    const house = await House.findByIdAndUpdate(id, updateData, { new: true });
    if (!house) {
      const error = new Error("House not found");
      error.status = 404;
      return next(error);
    }
    res.status(200).json(house);
  } catch (error) {
    next(error);
  }
};

exports.addComments = async (req, res, next) => {
  const { comments } = req.body; //Get comments from body
  const userId = req.user.id; //Get user from auth token
  const { id } = req.params; //Get house ID

  try {
    const house = await House.findById(id);

    if (!house) {
      return res.status(404).json({ message: "House not found" });
    }

    house.comments.push({
      user: userId,
      content: comments,
      createdAt: new Date(),
    });

    await house.save();

    const updatedHouse = await House.findById(id).populate(
      "comments.user",
      "firstName lastName",
    );
    res.status(201).json(updatedHouse);
  } catch (error) {
    next(error);
  }
};

exports.addLikes = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const house = await House.findById(id);

    if (!house) {
      return res.status(404).json({ message: "House not found" });
    }
    const alreadyLiked = house.likes.some(
      (like) => like.user.toString() === userId,
    );
    if (alreadyLiked) {
      house.likes = house.likes.filter(
        (like) => like.user.toString() !== userId,
      );
    } else {
      house.likes.push({ user: userId });
    }

    await house.save();
    res.status(201).json(house);
  } catch (error) {
    next(error);
  }
};

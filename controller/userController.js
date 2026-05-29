const User = require("../models/userModel");
const cloudinary = require("cloudinary").v2;
const jwtToken = require('jsonwebtoken')

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API,
  api_secret: process.env.CLOUD_SECRET,
});

const maxAge = 3 * 24 * 60 * 60;
const createToken = (id, role, isAdmin)=>{
    return jwtToken.sign({id, role, isAdmin}, process.env.JWT_SECRET, {
        expiresIn: maxAge
    })
}
exports.signUp = async (req, res, next) => {
  const { firstName, lastName, state, email, password, role, profileImage } = req.body;
console.log("Received body:", req.body); 

  try {
    let imageUrl = "";

    if (profileImage) {
      const uploadResult = await cloudinary.uploader.upload(profileImage, {
        resource_type: "image",
      });
      imageUrl = uploadResult.secure_url;
    }

    const user = await User.create({
      firstName,
      lastName,
      state,
      email,
      profileImage: imageUrl,
      password,
      role,
    });

    const token = createToken(user._id, user.role, user.isAdmin)

    const userData = user.toObject()
    delete userData.password

    res.status(201).json({user: userData, token})
  } catch (error) {
    next(error)
  }
};

exports.login = async (req, res, next)=>{
const { email, password } = req.body

try {
    const user = await User.login(email, password)
    const userData = user.toObject()
    delete userData.password
    const token = createToken(userData._id, userData.role, user.isAdmin)
    res.status(200).json({user: userData, token})

} catch (error) {
    next(error)
}
}

exports.getMe = async (req, res, next)=>{
  const id = req.user.id
  try {
  const user = await User.findById(id).select('-password')

  if (!user) {
    return res.status(404).json({message: 'User not found'})
  }
  res.status(200).json(user)
  } catch (error) {
    next(error)
  }
}

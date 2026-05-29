const jwtToken = require("jsonwebtoken");

exports.validateHouseDetails = (req, res, next) => {
  const {
    title,
    address,
    location,
    description,
    price,
    bedrooms,
    bathrooms,
    area,
  } = req.body;
  if (
    !title ||
    !address ||
    !location ||
    !description ||
    !price ||
    !bedrooms ||
    !bathrooms ||
    !area
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }
  next();
};

exports.requireAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res
      .status(400)
      .json({ message: "Login or sign up to make this request" });
  }

  jwtToken.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
    if (err) {
      return res
        .status(400)
        .json({ message: "Login or sign up to make this request" });
    }
    req.user = decodedToken;
    next();
  });
};

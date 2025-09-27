const jwt = require("jsonwebtoken");

const jwtmiddleware = (req, res, next) => {
  const token = req.headers["authorization"].split(" ")[1];
  if (token) {
    try {
      const jwtResposne = jwt.verify(token, process.env.JWT_PASSWORD);
      console.log(jwtResposne);
      req.payload = jwtResposne.userId;
      next();
    } catch (error) {
      res.status(401).json("Invalid Token..Please login");
    }
  } else {
    res.status(404).json("Missing Token ");
  }
};
module.exports = jwtmiddleware;


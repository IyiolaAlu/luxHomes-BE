const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require('cors')
const errHandler = require("./middleware/errorHandler");
dotenv.config();

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Database started successfully");
  })
  .catch((err) => {
    console.log("Error connecting to Database", err);
  });


const app = express();
app.use(cors())
app.use(express.json({ limit: '50mb' }));

const houseRouter = require('./routes/houseRoutes')
const userRouter = require('./routes/userRoutes')
app.use('/api/houses', houseRouter)
app.use('/api/users', userRouter)

app.use(errHandler)

const port = process.env.PORT;

app.listen(port, (err) => {
  if (err) {
    console.log("Error starting server", err);
  } else {
    console.log(`Server started on port ${port}`);
  }
});

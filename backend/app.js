const express = require("express");
const cors = require("cors");
const db = require("./utils/db-connection");
const itemModel = require("./models/itemModel");
const itemRouter = require("./routes/itemRouter");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/item", itemRouter);

db.sync({ alter: true })
  .then(() => {
    app.listen(3000, () => {
      console.log("server running.");
    });
  })
  .catch((err) => {
    console.log(err);
  });

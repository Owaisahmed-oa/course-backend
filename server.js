import mongoose from "mongoose";
import express from "express";
import courseRoutes from "./routes/courseRoutes.js";

// const express = require('express')

// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');


mongoose
  .connect("mongodb://localhost:27017/business")
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.log(err);
  });

const app = express();
const port = 3000

// app.get('/', (req, res) => {

//   res.send('Hello World!')
// })

app.use(express.json());


app.use("/api/v1/course", courseRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

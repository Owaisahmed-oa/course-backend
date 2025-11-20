// import dotenv from "dotenv";
// dotenv.config();
// import express from "express";
// import cors from "cors";
// import morgan from "morgan";
// import http from "http";
// import mongoose from "mongoose"; 

// // Connect to MongoDB

// mongoose
//   .connect(process.env.MONGO_URI, {})
//   .then(() => {
//     console.log("Database connected successfully");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// const app = express();
// const server = http.createServer(app);
// app.use(morgan("dev"));
// app.use(morgan("tiny"));
// app.use(cors({ origin: "*" }));

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Server Running");
// });

// app.get("/health", (req, res) => {
//   // Simple health check logi
//   mongoose.connection.readyState === 1
//     ? res.status(200).json({ status: "healthy" })
//     : res
//         .status(500)
//         .json({ status: "unhealthy", message: "Database connection failed" });
// });

// const PORT = process.env.PORT;

// server.listen(PORT, (req, res) => {
//   console.log(`Server Listening ${PORT} `);
// });
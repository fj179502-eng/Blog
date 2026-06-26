import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoute from "./route/authRoute.js";
import postRoute from "./route/postRoute.js";
import commentRoute from "./route/commentRoute.js";
import likeRoute from "./route/likeRoute.js";
import categoryRoute from "./route/categoryRoute.js"
import postCategoryRouter from "./route/postCategoryRoute.js";
import profileRoute from "./route/profileRoute.js";
import savePostRoute from "./route/savePostRoute.js";
import notificationRoute from "./route/notificationRoute.js";
import followerRoute from "./route/followerRoute.js"

dotenv.config();
const PORT = process.env.PORT || "4000";
const app = express();

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

app.use("/api", authRoute);
app.use("/api/post", postRoute);
app.use("/api/comment", commentRoute);
app.use("/api/like", likeRoute);
app.use("/api/category", categoryRoute);
app.use("/api/pcategory", postCategoryRouter);
app.use("/api/profile", profileRoute);
app.use("/api/savepost",savePostRoute);
app.use("/api/notification",notificationRoute);
app.use("/api/follower",followerRoute);

app.listen(PORT, () => {
    console.log(`Server is running on the port http://localhost:${PORT}`);
})

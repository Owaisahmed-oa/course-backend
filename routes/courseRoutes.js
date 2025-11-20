import express from "express"
import getAllCourses from "../controller/getAllCourses.js";
import addCourse from "../controller/addCourse.js";
import getCourseBySlug from "../controller/getCourseBySlug.js";
import updateCourse from "../controller/updateCourse.js";
import deleteCourse from "../controller/deleteCourse.js";

const router = express.Router();

router.route("/").get(getAllCourses);
router.route("/add").post(addCourse);
router.route("/:slug").get(getCourseBySlug);
router.route("/update/:id").put(updateCourse);
router.route("/delete/:id").delete(deleteCourse);

export default router;

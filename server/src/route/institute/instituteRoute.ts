import express, {Router} from "express"
import instituteControlller from "../../controller/institute/instituteControlller"
import Middleware from "../../middleware/middleware"
import asyncErrorHandler from "../../services/asyncErrorHandler"
// import {multer, storage} from "./../../middleware/multerMiddlewar"


const router:Router = express.Router()

router.route("/").post(Middleware.isLoggedIn, instituteControlller.createInstitute, instituteControlller.createTeacherTable,
instituteControlller.createStudentTable ,instituteControlller.createCategoryTable, asyncErrorHandler(instituteControlller.createCourseTable))


export default router
import express, {Request,Router} from "express";
import Middleware from "../../../middleware/middleware";
import asyncErrorHandler from "../../../services/asyncErrorHandler";
import {
  createCourse,
  deleteCourse,
  getAllCourse,
  getSinglecourse,
} from "../../../controller/institute/course/courseController";
import upload from "../../../middleware/multerupload";




const router = express.Router();


// fieldname --> frontend / postman bata chai k name aairachha file vanne kura
router
  .route("/")
  .post(Middleware.isLoggedIn,upload.single('courseThumbnail'), asyncErrorHandler(createCourse))
  .get(Middleware.isLoggedIn, asyncErrorHandler(getAllCourse));

router
  .route("/:id")
  .get(asyncErrorHandler(getSinglecourse))
  .delete(Middleware.isLoggedIn, asyncErrorHandler(deleteCourse));

export default router;

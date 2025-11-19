import express,{Router} from "express"
import asyncErrorHandler from "../../../services/asyncErrorHandler"
import { createCategory, deleteCategory, getCategories } from "../../../controller/institute/category/categoryControlller"
import Middleware from "../../../middleware/middleware"



const router:Router = express.Router()
router.route("/").post(Middleware.isLoggedIn, asyncErrorHandler(createCategory)).get(Middleware.isLoggedIn, asyncErrorHandler(getCategories))

router.route("/:id").delete(Middleware.isLoggedIn, asyncErrorHandler(deleteCategory))
export default router;
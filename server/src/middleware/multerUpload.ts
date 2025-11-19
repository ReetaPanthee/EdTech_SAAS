


import multer from "multer"
import {cloudinary, storage} from './../services/cloudinaryConfig'
import {Request} from "express"
const upload = multer({storage:storage,
  fileFilter : (req:Request,file:Express.Multer.File,cb)=>{
    const allowedFilesTypes= ['image/png','image/jpg','image/jpg']
    if(allowedFilesTypes.includes(file.mimetype))
   { cb(null,true)
  } else{
    cb(new Error("only image support garchha"))
  }}
})

export default upload
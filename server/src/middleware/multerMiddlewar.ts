import {Request} from "express"
import multer from "multer"

const storage = multer.diskStorage({
  //location incoming file kata rakhne vanne ho
  //cb ->callback function
  //cb(error, success)
  destination: function(req:Request,file:Express.Multer.File,cb: any){
cb(null, './src/storage')
  },
  // mathi ko loaction deko ma rakhey pachhi , k name ma rkhne vanne 
  filename: function(req:Request,file:Express.Multer.File,cb: any){
cb(null,Date.now() + "-" + file.originalname)

  }
})

export {multer, storage}

/*
1212==> date.now() --> 1212-hello.pdf
hello.pdf ---> multer ---> location(src/storage) --> Rita_hello.pdf
hello.pdf--> multer--> location(storage) --> hello-1212.pdf

*/
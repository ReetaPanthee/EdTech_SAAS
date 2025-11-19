import { Response} from "express"
import sequelize from "../../../database/connection";
import {IExtendedRequest} from "../../../middleware/type";
import { QueryTypes } from "sequelize";

const createCourse = (req:IExtendedRequest,res:Response) =>{
  const instituteNumber = req.user?.currentInstituteNumber
 
  const {coursePrice, courseName, courseDescription, courseDuration, courseLevel, categoryId} = req.body;
  if(!coursePrice || !courseName || !courseDescription || !courseDuration || !courseLevel || !categoryId){
    return res.status(400).json({
      message:" Please provide coursePrice, courseName, courseDescription, courseDuration, courseLevel, categoryId ."
    })
  }
 
const courseThumbnail = req.file ? req.file.path: null;


  const returnedData= sequelize.query(`INSERT INTO course_${instituteNumber}(coursePrice, courseName, courseDescription,courseDuration, courseLevel,courseThumbnail, categoryId)
    VALUES(?,?,?,?,?,?,?)`,{
    replacements: [coursePrice, courseName, courseDescription, courseDuration, courseLevel, courseThumbnail, categoryId],
    type: QueryTypes.INSERT
    })

    console.log(returnedData)
    res.status(200).json({
      message: "Course created successfully"
    })
}


const deleteCourse = async (req:IExtendedRequest, res: Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber;
  const courseId = req.params.id;
const courseData = await sequelize.query(`SELECT * FROM course_${instituteNumber} WHERE ID=?`,{
  replacements: [courseId],
  type: QueryTypes.SELECT
})

if(courseData.length == 0){
  return res.status(404).json({
    message: "no course with that id"
  })
}

await sequelize.query(`DELETE FROM course_${instituteNumber} WHERE id=?`,{
  replacements: [courseId],
  type: QueryTypes.DELETE
})
res.status(200).json({
  message: "course deleted successfully"
})
}



const getAllCourse = async (req:IExtendedRequest, res: Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber;
  // const datas = await sequelize.query(`SHOW TABLES LIKE 'course_%';`)
  const courses =await sequelize.query(`SELECT c.id,c.courseName FROM course_${instituteNumber} AS c JOIN category_${instituteNumber} AS cat ON c.categoryId = cat.id`,{
    type: QueryTypes.SELECT
  })
  res.status(200).json({
    message: "Course fetched",
    data: courses,

  })
}

const getSinglecourse = async(req:IExtendedRequest, res: Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber;
  const courseId = req.params.id;

  const course= await sequelize.query(`SELECT * FROM course_${instituteNumber} WHERE id=?`,{
    replacements: [courseId],
    type: QueryTypes.SELECT
  })


  res.status(200).json({
    message: "single course fetched",
    data: course
  })
}

export {createCourse, deleteCourse, getAllCourse, getSinglecourse};
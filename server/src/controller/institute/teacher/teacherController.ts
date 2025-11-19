
import {Response} from "express";
import sequelize from "../../../database/connection";
import { IExtendedRequest } from "../../../middleware/type";
import { QueryTypes } from "sequelize";
import generateRandomPassword from "../../../services/generateRandomPassword";
import sendMail from "../../../services/sendMail";



const createTeacher = async (req:IExtendedRequest, res: Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber
  const {teacherName, teacherEmail, teacherPhoneNumber,teacherExpertise,teacherSalary,teacherJoinedDate,courseId } = req.body
  const teacherPhoto = req.file ? req.file.path :"https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.shutterstock.com%2Fsearch%2Fdefault-image&psig=AOvVaw3z5fyplCtUvRfc_5Zdb5zK&ust=1762699982623000&source=images&cd=vfe&opi=89978449&ved=0CBUQjhxqFwoTCJCC4Knn4pADFQAAAAAdAAAAABAE"
  if(!teacherName || !teacherEmail || !teacherPhoneNumber || !teacherExpertise || !teacherSalary || !teacherJoinedDate || !courseId){
    return res.status(400).json({
      message: "Please provide teacherName, teacherEmail, teacherPhoneNumber, teacherExpertise, teacherSalary, teacherJoinedDate, courseId"
    })
  }
  const data = generateRandomPassword(teacherName)
const insertedData= await sequelize.query(`INSERT into teacher_${instituteNumber}(teacherName, teacherEmail, teacherPhoneNumber, teacherExpertise, joinedDate, salary, teacherPhoto,teacherPassword,courseId) VALUES(?,?,?,?,?,?,?,?,?)`,
  {
    type: QueryTypes.INSERT,
    replacements: [teacherName, teacherEmail, teacherPhoneNumber, teacherExpertise, teacherJoinedDate, teacherSalary, teacherPhoto,data.hashedVersion,courseId]
  })


  const teacherData :{id:string}[]= await sequelize.query(`SELECT id from teacher_${instituteNumber} WHERE teacherEmail=?`,{
    type:QueryTypes.SELECT,
    replacements: [teacherEmail]
  })

  console.log(insertedData, "insertedData")

// await sequelize.query(`UPDATE course_${instituteNumber} SET teacherId=? WHERE id=?`,{
//   type: QueryTypes.UPDATE,
//   replacements: [teacherData[0].id, courseId]
// })


const mailInformation = {
to : teacherEmail,
subject: "Welcome to our saas project",
text : `welcome welcome, Email : ${teacherEmail}, Password : ${data.plainVersion},
Your Institute Number: ${instituteNumber}`
}
await sendMail(mailInformation)


  res.status(200).json({
    message: "teacher created"
  })

}
  const getTeachers = async (req:IExtendedRequest,res:Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber;
  const teachers = await sequelize.query(`SELECT t.*,c.courseName FROM teacher_${instituteNumber}  AS t JOIN course_${instituteNumber} AS c ON t.courseId = c.id`,{
    type: QueryTypes.SELECT
    })
    res.status(200).json({
message: "teachers fetched", 
data:teachers
    })
  }


const deleteTeacher = async(req:IExtendedRequest, res:Response)=>{
  const instituteNumber = req.user?.currentInstituteNumber;
  const id = req.params.id;
  await sequelize.query(`DELETE FROM teacher_${instituteNumber} WHERE id=?`,{
    type: QueryTypes.DELETE,
    replacements: [id]
  })
  res.status(200).json({
message: "teacher deleted successfully"
  })
}

export {createTeacher,getTeachers,deleteTeacher}
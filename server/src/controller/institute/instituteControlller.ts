import {NextFunction, Request, Response} from "express"
import sequelize from "../../database/connection";
import generateRandomInstituteNumber from "../../services/generateRandomInstituteNumber";
import {IExtendedRequest} from "../../middleware/type";
import User from "../../database/models/user.model";
import categories from "../../seed";





class instituteControlller{
  static async createInstitute(req:IExtendedRequest,res:Response,next:NextFunction){
const {instituteName, instituteEmail, institutePhonenumber, instituteAddress}= req.body
const instituteVatNo= req.body.instituteVatNo || null;
const institutePanNo = req.body.institutePanNo || null
if(!instituteName || !instituteEmail || !institutePhonenumber || !instituteAddress) {
res.status(200).json({
  message: "Please provide institutenName, instituteEmail, institutePhoneNumber, institueAddress"
})
return
}



  // aayo vane --> institue create garnu pareyo--> institue_1234, course_12345

const instituteNumber = generateRandomInstituteNumber()

await sequelize.query(`CREATE TABLE IF NOT EXISTS institute_${instituteNumber}(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
instituteName VARCHAR(255) NOT NULL,
instituteEmail VARCHAR(255) NOT NULL,
institutePhonenumber VARCHAR(255) NOT NULL,
instituteAddress VARCHAR(255) NOT NULL,
  institutePanNo VARCHAR(255),
  instituteVatNo VARCHAR(255),
  createAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updateAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMEsTAMP
  ) `)


  await sequelize.query(`INSERT INTO institute_${instituteNumber}(instituteName,
   instituteEmail, institutePhonenumber, instituteAddress,
    institutePanNo, instituteVatNo ) VALUES(?,?,?,?,?,?)`,
   {replacements: [instituteName,
   instituteEmail, institutePhonenumber, instituteAddress, institutePanNo, instituteVatNo]})

await sequelize.query(`CREATE TABLE IF NOT EXISTS user_institute(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
  userId VARCHAR(255) REFERENCES users(id),
  instituteNumber INT UNIQUE)`)




if(req.user){
  // const user = await User.findByPk(req.user.id);
  // user?.currentInstituteNumber = instituteNumber;
  // await user?.save()

  await sequelize.query(`INSERT INTO user_institute(userId, instituteNumber) values(?,?)`,{
    replacements: [req.user.id, instituteNumber]
  })


  await User.update({
    currentInstituteNumber: instituteNumber,
    role: "institute"
  }, {
    where: {
      id: req.user.id
    }
  })

}

if(req.user){
req.user.currentInstituteNumber = instituteNumber
}


next()


   
}

static async createTeacherTable(req:IExtendedRequest,res:Response,next:NextFunction){
  const instituteNumber = req.user?.currentInstituteNumber;
  await sequelize.query(`CREATE TABLE IF NOT EXISTS teacher_${instituteNumber}(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
teacherName VARCHAR(255) NOT NULL,
teacherEmail VARCHAR(255) NOT NULL UNIQUE,
teacherPhonenumber VARCHAR(255) NOT NULL UNIQUE,
teacherExpertise VARCHAR(255),
joinedDate DATE,
salary VARCHAR(100),
teacherPhoto VARCHAR(255),
teacherPassword VARCHAR(255),
courseId VARCHAR(100) REFERENCES course_${instituteNumber}(id),
createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) `)
   next();
}


static async createStudentTable(req:IExtendedRequest,res:Response,next: NextFunction){
  try{
  const instituteNumber = req.user?.currentInstituteNumber;
  await sequelize.query(`CREATE TABLE IF NOT EXISTS student_${instituteNumber}(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
studentName VARCHAR(255) NOT NULL,
studentPhonenumber VARCHAR(255) NOT NULL UNIQUE,
studentAddress TEXT,
enrolledDate DATE,
studentImage VARCHAR(255),
createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) `)
   next()
} catch (error){
  console.log(error,"Error")
  res.status(500).json({
    message: error
  })
}
} 


static async createCourseTable(req:IExtendedRequest,res:Response){
  const instituteNumber = req.user?.currentInstituteNumber;
  await sequelize.query(`CREATE TABLE IF NOT EXISTS course_${instituteNumber}(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
courseName VARCHAR(255) NOT NULL UNIQUE,
coursePrice VARCHAR(255) NOT NULL ,
courseDuration VARCHAR(255),
courseLevel ENUM('beginner', 'intermediate', 'advance') NOT NULL,
courseThumbnail VARCHAR(200),
courseDescription TEXT,
teacherId VARCHAR(36) REFERENCES teacher_${instituteNumber} (id),
categoryId VARCHAR(36) NOT NULL REFERENCES category_${instituteNumber} (id),
createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) `)
 

  res.status(200).json({
  message: "Institute created.",
  instituteNumber
})
}


static async createCategoryTable(req:IExtendedRequest,res:Response,next:NextFunction){
  const instituteNumber = req.user?.currentInstituteNumber;
  await sequelize.query(`CREATE TABLE IF NOT EXISTS category_${instituteNumber}(
id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()), 
categoryName VARCHAR(255) NOT NULL,
categoryDescription TEXT,
createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) `)

categories.forEach(async function(category){
  await sequelize.query(`INSERT INTO category_${instituteNumber}(categoryName,categoryDescription) VALUES (?,?)`,{
    replacements: [category.categoryName,category.categoryDescription]
  })
})

   next();
}

}




export default  instituteControlller 
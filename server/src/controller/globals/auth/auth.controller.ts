//logical code
/*
REGISTER
incoming data --> username, email,password
processing /checking --> email valid, compulsory data auna pareyo
db query --> table ma insert/read/delete,update
LOGIN
LOGOUT
FORGOT PASSWORD
RESET PASSWORD / OTP

*/
import {Request, Response} from "express"
import User from "../../../database/models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import generateJWTToken from "../../../services/generateJwtToken";


//json data= re.body
//files --> req.files /file

// const registerUser =async (req:Request,res:Response)=>{
// const {username, password, email}= req.body;
// if(!username|| !password|| !email){

//   res.status(400).json({
//     message: "Please provide username, password, email"
//   })
//   return 
// } 
//   //insert into users table
//   await User.create({
//     username: username,
//     password: password,
//     email: email
//   })
//   res.status(200).json({
//     mssage: "User registered successfully"
//   })

// }

/*
login flow:
email/username,password (baisc)
email,password --> data accept --> validation-->
//fisrt check emails exits or not(verify) --> yes--> check password now -->
token generation (json web token {JWT})
no--> not registered


google login, fb, github (oauth)
email login(SSO)

*/

class AuthControlller{
static async registerUser(req:Request,res:Response){


  if(req.body ==undefined){
res.status(400).json({
  message: "No data was sent"
})
  }

const {username, password, email}= req.body;
if(!username|| !password|| !email){
  res.status(400).json({
    message: "Please provide username, password, email"
  })
  return 
} 
  //insert intp users table
  await User.create({
    username: username,
    password: bcrypt.hashSync(password, 12),
    email: email
  })
  res.status(201).json({
    mssage: "User registered successfully"
  })

}

static async loginUser(req:Request,res:Response){
  const {email,password}= req.body;
  if(!email || !password){
    res.status(400).json({
      message : "Please provide email and password"
    })
    return
  }
   const data= await User.findAll({
    where:{
      email
    }
  })
  if(data.length ==0){
    res.status(404).json({
      message:"Not registered"
    })
  } else{
    //check password
    // compare( plain password user bata aako password, hash password register huda)
   const isPasswordMatch =  bcrypt.compareSync(password, data[0].password)
   if(isPasswordMatch){
//login vayo, token gneration
const token = generateJWTToken({id: data[0].id})
   res.status(200).json({
   data: {
    token: token,
    username: data[0].username
   },
    message: "Login seccessfully"
   })
   } else{
    res.status(401).json({
      message: "Invalid email or password"
    })
   }
   }
}
}
  

export default AuthControlller;
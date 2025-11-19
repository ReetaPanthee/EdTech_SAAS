import {Request} from "express";


interface IExtendedRequest extends Request {
  user ?: {
    email: string,
    role: string,
    username: string,
     instituteNumber : number
  }
}
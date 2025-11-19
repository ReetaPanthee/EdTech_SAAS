import nodemailer from "nodemailer";


interface IMailInformation {
  to : string,
  subject : string,
  text: string
}

const sendMail =async  (mailInformation:IMailInformation )=>{
  // createTransport() ==> configuration setup lai transport
 const transporter =  nodemailer.createTransport({
service: "gmail",
auth : {
user: process.env.NODEMAILER_GMAIL,
pass: process.env.NODEMAILER_GMAIL_APP_PASSWORD
// real password haina, app password ho 
// (google account--> security--> search app password --> create --> remove space of app password)
}
  })

  const mailFormatObject = {
    from: "saas MERN <nonotyou17@gmail.com>",
    to :mailInformation.to,
    subject : mailInformation.subject,
    text: mailInformation.text
  }
try {
  await transporter.sendMail(mailFormatObject)
} catch(error){
  console.log(error)
}
}

export default sendMail
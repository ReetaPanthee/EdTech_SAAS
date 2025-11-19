import axios from "axios";

const APIWITHTOKEN = axios.create({
  baseURL: "http://localhost:4000/api/",
  headers: {
    "Authorization" : typeof window!== 'undefined' ? localStorage.getItem("token") : null,
    "content-type": "application/json" ,// sent vairako data ko format
    "Accept": "application/json", //receive huda ko data ko format
  }
})


export default APIWITHTOKEN
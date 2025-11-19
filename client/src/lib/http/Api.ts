import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api/",
  headers: {
    "content-type": "application/json" ,// sent vairako data ko format
    "Accept": "application/json", //receive huda ko data ko format
  }
})
export default API
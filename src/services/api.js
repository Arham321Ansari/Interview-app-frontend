import axios from "axios";

const API = axios.create({
    baseURL: "https://mockify-interview-app.onrender.com"
})

export default API;
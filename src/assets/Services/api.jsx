import axios from "axios";

const api = axios.create({
    baseURL: "https://api.freeapi.app/api/v1",
    headers:{
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use(
    (config)=>{
        const token ="token";
        console.log(token);
        
        if(token){
            config.headers.Authorization = token;
        }
        return config;
    },

    (err)=> {
        return Promise.reject(err)
    }

);

export const signuplogin = {
    signup: async(data)=> {
        const res = await api.post("/users/register",data);
        return res.data;
    },
    login: async(data) => {
        const res = await api.post("users/login", data);
        return res.data;
    },
}

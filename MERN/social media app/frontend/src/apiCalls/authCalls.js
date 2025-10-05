import axios from "axios"
import base_url from "./config"


const api = axios.create({
    baseURL: base_url,
    withCredentials: true
});


export const signUp = async (userData) => {
    try{
        const response = await api.post('/signUp', userData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    }   
    catch(err){
        console.log(err);
    }
}


export const signIn = async (userData) => {
    try{
        const response = await api.post('/signIn', userData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    }
    catch(err){
        console.log(err);
    }
}

export async function getCurrentUser() {
    try{
        const response = await api.get('/user/current');
        return response.data;
    }
    catch(err){
        console.log(err);
    }
}



 

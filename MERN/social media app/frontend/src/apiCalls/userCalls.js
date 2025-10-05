import axios from "axios";
import base_url from "./config";

const api = axios.create({
    baseURL: base_url,
    withCredentials: true,
});

export const getProfile = async (userName) => {
    try {
        const response = await api.get(`/user/profile/${userName}`);
        return response.data;
    } catch (err) {
        console.log(err);
    }
};


export const editUserProfile = async (formData) => {
    try {
        const response = await api.post(`/user/editProfile`, formData, { withCredentials: true });
        return response.data;           
    } catch (err) {
        console.log("Error while editing profile in the client side", err);
    }
}
import React from "react";
import { useEffect } from "react";
import { getCurrentUser } from "../apiCalls/authCalls";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

export default function useCurrentUser() {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUser = async () => {
            try{
                const res = await getCurrentUser();
                dispatch(setUserData(res.user));
            }
            catch(err){
                console.log(err);
            }   
        }
        fetchUser();
    }, [])

}
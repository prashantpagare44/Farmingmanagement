import React , { useEffect } from 'react';
import { useNavigate , useLocation } from 'react-router-dom';

export const Profile = ()=>{
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(()=>{
        const queryParams = new URLSearchParams(location.search);
       const token = queryParams.get('token');
       if(token){
        localStorage.setItem('token',token);
        navigate('/dashboard');
       }
       else{
        navigate('/login')
       }
    },[navigate,location.search]);
    return <div className="">Loading...</div>
}
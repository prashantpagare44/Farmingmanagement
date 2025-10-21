import React from 'react'
import { useForm } from 'react-hook-form'

import axios from 'axios'

import { useNavigate , useParams } from 'react-router-dom'

const ResetPassword = ()=>{
    const { register , handleSubmit , formState:{ errors }} = useForm();
    const navigate = useNavigate();
    const { token } = useParams();
    
    const onSubmit = async(data)=>{
        try{
            await axios.post(`http://localhost:3000/api/auth/reset-password/${token}`,data);
            alert('Your password has been reset successfully');
            navigate('/login');

        }
        catch(error)
        {
          alert(error.response.data.message || "error reseting password");
        }
    }
   return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Set New Password</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">New Password</label>
                        <input
                            type="password"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                            {...register("password", { required: "New password is required" })}
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                    >
                        Reset Password
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ResetPassword;

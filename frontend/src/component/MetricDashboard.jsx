import React , {useState , useEffect} from 'react'
import axios from 'axios'

import Metriccard from './Metriccard.jsx'

export default function MetricDashboard({ onDataFetched })
{
    const [ metrics , setMetrics ] = useState([]);
    const [ loading , setLoading] = useState(true);
    
    useEffect( ()=>{
        const fetchMetrics = async()=>{
           try{
            const token = localStorage.getItem('token');
            if(!token)
            {
                setLoading(false);
                console.log("token not found ");
                return 
            }
        const response = await axios.get(`http://localhost:3000/api/dashboard/metrics`, {
                    headers:{Authorization: `Bearer ${token}`}
                });
            
            console.log("Data from backend:", response.data)
            setMetrics(response.data.metrics);
            onDataFetched(response.data.weatherDescription);
            setLoading(false);
        }
        catch (error) {
                console.error("Error fetching metrics:", error);
                setLoading(false);
            }

        }
         fetchMetrics();
       
    },[])
    if (loading) {
        return <div>Loading metrics...</div>;
    }
    return(
        <>
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">प्रमुख मेट्रिक्स</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {metrics.map(metric=>(
             <Metriccard key={metric.id} name={metric.name} value={metric.value} icon={metric.icon} />
             ))}
            </div>
        </div>
        </>
    )
}


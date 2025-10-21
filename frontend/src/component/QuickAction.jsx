import React,{useState}  from 'react'


export default function QuickAction()
{
     const [isIrrigationOn, setIsIrrigationOn] = useState(false);
        const [isRefreshing, setIsRefreshing] = useState(false);
        const toggleIrrigation=async()=>{
            try
            {
                const token = localStorage.getItem('token');
                await axios.post(`http://localhost:3000/api/auth/irrigation/toggle`,{isIrrigationOn:!isIrrigationOn},
                    {headers: { Authorization: `Bearer ${token}`}}
                )
                 setIsIrrigationOn(prev => !prev);
            }
    
             catch(error)
            {
                  console.error("Error toggling irrigation:", error);
    
            }
        }
        
        const  refreshSensors = async ()=>{
              setIsRefreshing(true);
              try{
              const token = localStorage.getItem('token');
              await axios.post('http://localhost:3000/api/farm/metrics/refresh', {}, {
             headers: { Authorization: `Bearer ${token}` }
      });
        }
        catch(error){
                 console.error("Error refreshing sensors:", error);

        }
        setIsRefreshing(false);
    }
    return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">त्वरित कार्य</h2>
      
      <div className="space-y-4">
        {/* सिंचाई शुरू करें */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700">सिंचाई शुरू करें</span>
          <label htmlFor="irrigation-toggle" className="flex items-center cursor-pointer">
            <div className="relative">
              <input type="checkbox" id="irrigation-toggle" className="sr-only" checked={isIrrigationOn} onChange={toggleIrrigation} />
              <div className="block bg-gray-600 w-12 h-7 rounded-full"></div>
              <div className="dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition"></div>
            </div>
          </label>
        </div>
        
        {/* सभी सेंसर रीफ़्रेश करें */}
        <div className="flex items-center justify-between">
          <span className="text-gray-700">सभी सेंसर रीफ़्रेश करें</span>
          <button onClick={refreshSensors} disabled={isRefreshing} className="px-4 py-2 text-sm bg-gray-200 rounded-md hover:bg-gray-300">
            {isRefreshing ? 'रीफ़्रेश हो रहा है...' : 'रीफ़्रेश करें'}
          </button>
        </div>
      </div>
    </div>
  );
};
import  React,{ useState , useEffect } from 'react';
import Header from '../component/Header.jsx'
import QuickActions from '../component/QuickAction.jsx'
import MainSections from '../component/MainSection.jsx'
import MetricDashboard from '../component/MetricDashboard.jsx'
import CropSummary from '../component/Cropsummary.jsx'
export default function Dashboard()
{
    const [currentUser , setCurrentUser] = useState(null);
    

    useEffect(()=>{
        const user = JSON.parse(localStorage.getItem('user'));
        setCurrentUser(user);
    },[])
    return (
      <div className="bg-gray-100 min-h-screen p-4 md:p-8 font-sans">
      
      <Header user={currentUser} />

      
    <main className="container mx-auto mt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <MetricDashboard/>
                  {/* ✅ यहाँ CropSummary कंपोनेंट को रेंडर करें */}


                    {/* Right Sidebar */}
                    <div className="md:col-span-1 space-y-6">
                        <QuickActions /> {/* ✅ यहाँ QuickActions कंपोनेंट को रेंडर करें */}
                        <MainSections />
                    </div>
                    <CropSummary />
                </div>
            </main>
    </div>
     )
}
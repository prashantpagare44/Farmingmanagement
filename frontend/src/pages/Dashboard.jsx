
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import Header from '../component/Header.jsx';
import QuickActions from '../component/QuickAction.jsx';
import MainSections from '../component/MainSection.jsx';
import MetricDashboard from '../component/MetricDashboard.jsx';
import CropSummary from '../component/Cropsummary.jsx';
import DailyTip from '../component/Dailytip.jsx';


export default function Dashboard() {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    const [dashboardData, setDashboardData] = useState({
        metrics: [],
        dailyTip: 'आज की मुख्य सलाह यहाँ प्रदर्शित होगी।',
        cropSummary: [],
    }); 

    const fetchDashboardData = useCallback(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            const [metricsResponse, cropSummaryResponse] = await Promise.all([
                 axios.get('http://localhost:3000/api/dashboard/metrics', { headers: { Authorization: `Bearer ${token}` } }),
                 axios.get('http://localhost:3000/api/crop/list', { headers: { Authorization: `Bearer ${token}` } })
            ]);

            setDashboardData({
                metrics: metricsResponse.data.metrics || [],
                dailyTip: metricsResponse.data.weatherDescription || 'मौसम की जानकारी जल्द ही उपलब्ध होगी।',
                cropSummary: cropSummaryResponse.data.crops || [],
            });
            
        } catch (error) {
            console.error("Dashboard Data Fetch Error:", error.response?.data?.message || error.message);
            setDashboardData(prev => ({
                ...prev,
                dailyTip: 'डेटा लोड करने में विफल। API Key जाँचें।'
            }));
        } finally {
            setLoading(false);
        }
    }, [navigate]); 

    useEffect(()=>{
        const user = JSON.parse(localStorage.getItem('user'));
        const token = localStorage.getItem('token');
        
        if (!token || !user) {
            navigate('/login');
            return;
        }
        
        setCurrentUser(user);
        fetchDashboardData(); 
    },[navigate, fetchDashboardData]) 
    
    
    
    if (loading || !currentUser) {
        return <div className="flex items-center justify-center min-h-screen">Loading Dashboard...</div>;
    }

   
   

return (
    <div className="bg-gray-300 min-h-screen p-4 md:p-8 font-sans">
        
        <Header user={currentUser} />

        <main className="container mx-auto mt-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* 🔄 LEFT/CENTER COLUMN (8/12 width) */}
                <div className="md:col-span-8 space-y-8">
                    
                    {/* A. Daily Tip (Emphasis on the most important advice) */}
                    <DailyTip tip={dashboardData.dailyTip} />
                    
                    {/* B. Main Metrics and Crop Summary Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {/* Metrics Dashboard */}
                        <div className="lg:col-span-2">
                            <MetricDashboard metrics={dashboardData.metrics} /> 
                        </div>
                        {/* Crop Summary */}
                        <div className="lg:col-span-1">
                            <CropSummary crops={dashboardData.cropSummary} />
                        </div>
                    </div>
                </div>

                {/* 🔄 RIGHT COLUMN (4/12 width - Sidebar) */}
                <div className="md:col-span-4 space-y-6">
                    <QuickActions onRefreshMetrics={fetchDashboardData} /> 
                    <MainSections />
                </div>
            </div>
        </main>
    </div>
);
}
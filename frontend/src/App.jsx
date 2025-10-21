import './App.css';
import LoginOptions from './component/LoginOptions.jsx';
import Login from './component/Login.jsx';
import Signup from './component/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Completeprofile from './component/Completeprofile.jsx'
import './i18n.jsx'; 
import ForgotPassword from './pages/Forgotpassword.jsx'; 
import ResetPassword from './pages/ResetPassword.jsx'; 
import Marketprice from './pages/Marketprice.jsx'
import Aisolution from './pages/Aisolution.jsx'

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginOptions />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path='/complete-profile' element = {<Completeprofile/>}/>
          <Route path="/forgot-password" element={<ForgotPassword/>} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/market-prices" element={<Marketprice/>} />
          <Route path="/ai-solutions"  element={<Aisolution/>}></Route>

      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

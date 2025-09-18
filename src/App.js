
import './App.css';
import {  BrowserRouter, Route,  Routes } from 'react-router-dom';
import Login from './Components/LoginForm/Login';
import Forgot from './Components/ForgotPass/Forgot';
import { ToastContainer } from 'react-toastify';


function App() {
  return(
   <div>
    <BrowserRouter>
    <Routes>
        <Route path="/" element ={<Login/>}/>
        <Route path="/forgot" element={<Forgot/>}/>
    </Routes>
    <ToastContainer position="top-right" autoClose={3000}  theme="colored"  hideProgressBar={false}/>
    </BrowserRouter>
   </div>

  )
}

export default App;

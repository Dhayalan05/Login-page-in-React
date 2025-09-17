
import './App.css';
import {  Route,  Routes } from 'react-router-dom';
import Login from './Components/LoginForm/Login';
import Forgot from './Components/ForgotPass/Forgot';


function App() {
  return(
   <div>
    <Routes>
        <Route path="/" element ={<Login/>}/>
        <Route path="/forgot" element={<Forgot/>}/>
    </Routes>
   </div>

  )
}

export default App;

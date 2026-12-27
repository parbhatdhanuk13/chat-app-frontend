import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage'
import ChatApp from './component/Chat';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import { ToastContainer } from "react-toastify";
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LandingPage/>} />
      <Route path='/register' element={<RegisterPage/>} />
      <Route path='/login' element={<LoginPage/>} />
       <Route path='/chat' element={<ChatApp/>} />
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  )
}

export default App
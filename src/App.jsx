import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage'
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import { ToastContainer } from "react-toastify";
import ChatPage from './pages/ChatPage';
import NotFound from './component/NotFound';
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LandingPage/>} />
      <Route path='/register' element={<RegisterPage/>} />
      <Route path='/login' element={<LoginPage/>} />
       <Route path='/chat' element={<ChatPage/>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  )
}

export default App
import React from 'react'
import{BrowserRouter,Routes,Route}from "react-router-dom";
import Home from "./Pages/Home"
import Users from './Pages/Users';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Navbar from './components/Navbar';
import User from './Pages/User';
import Error from './Pages/Error';

const App = () => {
  return (
   <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/users" element={<Users />} />
    <Route path="/user/:username" element={<User/>} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="*" element={<Error/>} />
   </Routes>
   </BrowserRouter>
  )
}

export default App
import React from 'react'
import Login from './Login'
// import Slidebar from './slidebar'
import Dashboard from './component/Dashboard.jsx'
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard/*' element={<Dashboard />} />
        <Route path='/*' element={<h1>404 Page not found!</h1>} />
        {/* <Login /> */}
        {/* <Slidebar /> */}
        {/* <Dashboard /> */}
      </Routes>
    </div>
  )
}

export default App


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Coach from './pages/Coach';
import Nutrition from './pages/Nutrition';
import Shop from './pages/Shop';
import Timer from './pages/Timer';
import Admin from './pages/Admin';

export default function App(){
  return (
    <Router>
      <div className="container">
        <div className="header">
          <div className="brand">GlobalFit Demo</div>
          <div className="nav">
            <Link to="/">Login</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/explore">Explore</Link>
            <Link to="/coach">Coach</Link>
            <Link to="/nutrition">Nutrition</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/timer">Timer</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/explore" element={<Explore/>} />
          <Route path="/coach" element={<Coach/>} />
          <Route path="/nutrition" element={<Nutrition/>} />
          <Route path="/shop" element={<Shop/>} />
          <Route path="/timer" element={<Timer/>} />
          <Route path="/admin" element={<Admin/>} />
        </Routes>
      </div>
    </Router>
  )
}

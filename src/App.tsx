import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Vendors from './pages/Vendors';
import Map from './pages/Map';
import Search from './pages/Search';
import Recommendations from './pages/Recommendations';
import Profile from './pages/Profile';
import VendorSignup from './pages/VendorSignup';
import VendorDetail from './pages/VendorDetail';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/map/:id" element={<Map />} />
          <Route path="/search" element={<Search />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/vendor-signup" element={<VendorSignup />} />
          <Route path="/vendor/:id" element={<VendorDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
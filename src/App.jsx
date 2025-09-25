import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import AboutUs from './Pages/AboutUs';
import OurClients from './pages/OurClients';
import PricingPage from './pages/Pricing';
import ContactPage from './pages/ContactPage';  // Fixed import name
import Medica from './pages/Products/Medica';  // Fixed path casing
import OnePicker from './pages/Products/Onepicker';  // Fixed import name and path
import OneRetail from './pages/Products/Oneretail';  // Fixed import name and path
import OneSalesman from './pages/Products/Onesalesman';  // Fixed import name and path
import { BlogList, BlogPost } from './pages/Blog';  // Added blog imports

function App() {
  return (
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<AboutUs />} />
    //     <Route path="/clients" element={<OurClients />} />
    //     <Route path="/pricing" element={<PricingPage />} />
    //     <Route path="/contact" element={<ContactPage />} />
        
    //     {/* Product Routes */}
    //     <Route path="/products/medica" element={<Medica />} />
    //     <Route path="/products/onepicker" element={<OnePicker />} />
    //     <Route path="/products/oneretail" element={<OneRetail />} />
    //     <Route path="/products/onesalesman" element={<OneSalesman />} />
        
    //     {/* Blog Routes */}
    //     <Route path="/blog" element={<BlogList />} />
    //     <Route path="/blog/:slug" element={<BlogPost />} />
    //   </Routes>
    // </Router>
    <>
    <h1>Hello</h1>
    </>
  );
}

export default App;

import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import Navbar from './components/Navbar';
import ProductPage from './components/ProductPage';
import ProductDetailPage from './components/ProductDetailPage';
import AboutUsPage from './components/AboutUsPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status from localStorage on component mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  return (
    <Router>
      {isLoggedIn ? (
        <>
          <Navbar setIsLoggedIn={setIsLoggedIn} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ProductPage />} />
            <Route path="/shop/:id" element={<ProductDetailPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            {/* Redirect to home if route is not found */}
            <Route path="*" element={<Navigate to="/" />} />
            <Route path="/product-detail" element={<ProductDetailPage />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          {/* Redirect to login for all other routes if not logged in */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;

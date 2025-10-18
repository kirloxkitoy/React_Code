import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from './components/Navbar';
import Footer from "./components/footer";

const App: React.FC = () => {
  return(
    <Router>
    <Hero>
      <Navbar/>
       <div className="hero-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      <Footer/>
      </Hero> 
    </Router> 
  );
};
export default App;
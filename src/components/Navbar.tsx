import React from 'react';
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar: React.FC = ()  => {
 return(
    <nav className ="navbar navbar-expand-lg bg-primary fixed-top">
     <div className="container-fluid">
       <Link to ="/" className="navbar-brand fw-bold">My Website</Link>
       <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
       </button>
       <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link to ="/" className="nav-link active">Home</Link>
          </li>
          <li className="nav-item">
            <Link to ="/about" className="nav-link active">About Us</Link>
          </li>
          <li className="nav-item">
            <Link to ="/contact" className="nav-link active">Contact</Link>
          </li>
        </ul>
       </div>
     </div>
    </nav>
 );
};
export default Navbar;
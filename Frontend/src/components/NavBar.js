// Frontend/src/components/NavBar.js
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function NavBar() {
  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3">
        {/* Left: Hamburger button */}
        <button className="btn btn-outline-light me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#sideNav" aria-controls="sideNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Center: Brand */}
        <Link className="navbar-brand" to="/">Smart Campus</Link>

        {/* Right: Login/Signup */}
        <div className="ms-auto">
          <button className="btn btn-outline-light me-2">Login</button>
          <button className="btn btn-primary" to="/signup" onClick={closeOffcanvas}>Signup</button>
        </div>
      </nav>

      {/* Offcanvas Sidebar Menu */}
      <div className="offcanvas offcanvas-start bg-dark text-white" tabIndex="-1" id="sideNav" aria-labelledby="sideNavLabel" data-bs-backdrop="false">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="sideNavLabel">Menu</h5>
          <button type="button" className="btn-close btn-close-white text-reset" onClick={closeOffcanvas} aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/" onClick={closeOffcanvas}>Student Portal</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/admin" onClick={closeOffcanvas}>Admin Dashboard</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/admin/manage" onClick={closeOffcanvas}>Admin Management</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/admin/records" onClick={closeOffcanvas}>Admin Records</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/firebase-demo" onClick={closeOffcanvas}>Firebase Demo</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/poll" onClick={closeOffcanvas}>Real-Time Poll</NavLink>
            </li>
            <li className="nav-item mb-2">
              <NavLink className="nav-link text-white" to="/form-results" onClick={closeOffcanvas}>Google Form Results</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

const closeOffcanvas = () => {
    const offcanvasElement = document.getElementById('sideNav');
    // Check if Bootstrap's Offcanvas instance exists
    const bsOffcanvas = offcanvasElement ? window.bootstrap?.Offcanvas.getInstance(offcanvasElement) : null;
    if (bsOffcanvas) {
      bsOffcanvas.hide();
    }
  };

export default NavBar;

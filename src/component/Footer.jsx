import React from "react";
import { Link } from "react-router";
import logo from "../assets/Logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300">
      <div className="footer sm:footer-horizontal max-w-7xl mx-auto p-10">
        {/* Brand Info */}
        <aside>
          <Link to="/" className="flex items-center gap-2 mb-2">
            <img
              src={logo}
              alt="GameHub Logo"
              className="w-10 h-10 object-cover rounded-lg"
            />
            <span className="text-xl font-bold">GameHub</span>
          </Link>
          <p className="text-base-content/70 max-w-xs">
            Your ultimate destination to discover, track, and manage all your favorite games in one place.
          </p>
        </aside>

        {/* Explore Links (Matches Navbar) */}
        <nav>
          <h6 className="footer-title">Explore</h6>
          <Link to="/" className="link link-hover">Home</Link>
          <Link to="/all-games" className="link link-hover">All Games</Link>
          <Link to="/profile" className="link link-hover">My Profile</Link>
          <Link to="/installations" className="link link-hover">My Installations</Link>
          <Link to="/login" className="link link-hover">Login</Link>
        </nav>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-base-300 py-4 text-center text-sm text-base-content/60">
        <p>© {new Date().getFullYear()} GameHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
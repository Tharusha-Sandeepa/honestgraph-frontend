import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar({ theme, onToggleTheme }) {
  const { user, signOut } = useAuth();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Show elevated state once user scrolls at all
      setScrolled(currentY > 12);

      // Hide when scrolling down past threshold, show when scrolling up
      if (currentY > lastScrollY.current && currentY > 80) {
        setHidden(true);
      } else if (currentY < lastScrollY.current) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar${scrolled ? " navbar-scrolled" : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="navbar-brand">
        <div className="navbar-logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 18 L8 10 L12 14 L17 6 L21 11"
              stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="21" cy="11" r="2.2" fill="white"/>
          </svg>
        </div>
        <span className="navbar-name">HonestGraph</span>
      </div>

      <div className="navbar-actions">
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle dark/light mode"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        {user && (
          <div className="navbar-user">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="user-avatar"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="user-avatar-fallback">
                {(user.displayName || "U")[0].toUpperCase()}
              </div>
            )}
            <span className="user-name">{user.displayName}</span>
            <button className="signout-btn" onClick={signOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </motion.nav>
  );
}

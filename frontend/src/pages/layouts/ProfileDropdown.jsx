// ProfileDropdown.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Logout from '../Logout'

const ProfileDropdown = ({ username  }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-700 hover:bg-gray-600 transition"
      >
        {username} ▾
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg text-gray-900 z-50">
          <Link to="/profile" className="block px-4 py-2 hover:bg-gray-200" onClick={() => setOpen(false)}>
            Edit Profile
          </Link>
          <Link to="/settings" className="block px-4 py-2 hover:bg-gray-200" onClick={() => setOpen(false)}>
            Settings
          </Link>
{/*           <Link to="/logout" className="block px-4 py-2 hover:bg-gray-200" onClick={() => setOpen(false)}>
            Logout
          </Link> */}
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;

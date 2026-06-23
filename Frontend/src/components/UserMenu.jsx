import { useState } from "react";
import { Link } from "react-router-dom";
import { User } from "lucide-react";

function UserMenu({ isAuthenticated, handleLogout }) {
  const [iconOpen, setIconOpen] = useState(false);

  return (
    <div className="relative">
      { isAuthenticated ? (
        <>
          {/* User icon */}
          <button onClick={() => setIconOpen(!iconOpen)}>
            <User className="text-white w-6 h-6" />
          </button>

          {/* Dropdown */}
          {iconOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-indigo-900 rounded-md shadow-lg py-2 z-50">
              <Link
                to="/profile"
                className="block px-4 py-2 text-white hover:bg-indigo-800"
                onClick={() => setIconOpen(false)}
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setIconOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-white hover:bg-indigo-800"
              >
                Logout
              </button>
            </div>
          )}
        </>
      ) : (
        <Link
          to="/login"
          className="px-4 py-2 text-white bg-indigo-400 font-semibold rounded-md hover:shadow-[0_0_20px_rgba(59,130,246,0.7)] transition-shadow duration-200"
        >
          Sign In
        </Link>
      )}
    </div>
  );
}

export default UserMenu;

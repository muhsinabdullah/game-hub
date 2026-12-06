import { useContext } from "react";
import { NavLink, Link } from "react-router";
import logo from "../assets/Logo.jpg";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {})
      .catch((error) => console.log(error));
  };

  return (
    <nav className="bg-base-100 border-b border-base-300">
      <div className="max-w-7xl mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Gamehub Logo"
            className="w-9 h-9 object-cover rounded-lg"
          />
          <span className="text-xl font-bold">Gamehub</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-primary font-medium" : "hover:text-primary"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/games"
            className={({ isActive }) =>
              isActive ? "text-primary font-medium" : "hover:text-primary"
            }
          >
            All Games
          </NavLink>

          {/* Visible Only When Logged In */}
          {user && (
            <>
              <NavLink
                to="/top-rated"
                className={({ isActive }) =>
                  isActive ? "text-primary font-medium" : "hover:text-primary"
                }
              >
                Top Rated
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive ? "text-primary font-medium" : "hover:text-primary"
                }
              >
                My Profile
              </NavLink>
            </>
          )}
        </div>

        {/* Auth Section */}
        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" title={user.displayName || "My Profile"}>
                <img
                  src={user.photoURL || logo}
                  alt={user.displayName || "User Avatar"}
                  className="w-9 h-9 rounded-full object-cover border border-primary"
                />
              </Link>
              <button onClick={handleLogOut} className="btn btn-primary btn-sm">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
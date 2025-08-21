import { memo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Heart, User } from 'lucide-react';
import { useFavorites } from '../../shared/hooks/useFavorites';
import { useUser } from '../../shared/hooks/useUser';
import logo from '../../shared/assets/LOGOTYPE – BILETICK.svg'
import ThemeToggle from '../../theme/ThemeToggle';

const Header = () => {
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  const { user, logout } = useUser();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md py-8 px-16">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-10">
          <img src={logo} alt="" />
          <nav className="hidden md:flex space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-red-600 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/movie"
              className={({ isActive }) =>
                isActive
                  ? "text-red-600 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
              }
            >
              Movies
            </NavLink>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          
          <ThemeToggle />
          
          <NavLink
            to="/favorites"
            className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="View favorites"
          >
            <Heart className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </NavLink>
          
          <div className="relative group">
            {user ? (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline text-gray-700 dark:text-gray-300">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="ml-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                className="flex items-center space-x-2 focus:outline-none"
                onClick={() => navigate('/login')}
              >
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  <User className="w-5 h-5" />
                </div>
                <span className="hidden md:inline text-gray-700 dark:text-gray-300">Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
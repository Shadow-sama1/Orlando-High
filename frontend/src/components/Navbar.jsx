import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-primary text-white">
      <div className="container mx-auto flex flex-wrap items-center justify-between py-4 px-4">
        <Link to="/" className="text-lg font-bold">
          Orlando High
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/" className="hover:text-secondary">Home</Link>
          <Link to="/about" className="hover:text-secondary">About</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-secondary">Dashboard</Link>
              {user.role === 'staff' && (
                <>
                  <Link to="/upload-results" className="hover:text-secondary">Upload Results</Link>
                  <Link to="/manage-students" className="hover:text-secondary">Manage Students</Link>
                </>
              )}
              {user.role === 'admin' && (
                <>
                  <Link to="/user-management" className="hover:text-secondary">User Management</Link>
                  <Link to="/analytics" className="hover:text-secondary">Analytics</Link>
                </>
              )}
              <button onClick={logout} className="text-white hover:text-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-secondary">Login</Link>
              <Link to="/register" className="hover:text-secondary">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
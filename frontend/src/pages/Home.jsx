import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Orlando High School</h1>
          <p className="text-xl mb-8">Excellence in Education</p>
          <div className="space-x-4">
            <Link to="/about" className="bg-secondary text-primary px-6 py-2 rounded">Learn More</Link>
            {user ? (
              <Link to="/dashboard" className="bg-white text-primary px-6 py-2 rounded">Dashboard</Link>
            ) : (
              <Link to="/login" className="bg-white text-primary px-6 py-2 rounded">Login</Link>
            )}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold">P</div>
              <h3 className="text-xl font-semibold">Principal Name</h3>
              <p>Principal</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold">V</div>
              <h3 className="text-xl font-semibold">Vice Principal Name</h3>
              <p>Vice Principal</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold">S</div>
              <h3 className="text-xl font-semibold">Key Staff Name</h3>
              <p>Position</p>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="bg-gray-200 py-16">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">School Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Sports</h3>
              <p>Our sports programs foster teamwork and physical fitness.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Academics</h3>
              <p>Excellence in academics with various clubs and competitions.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Events</h3>
              <p>Cultural events and celebrations throughout the year.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
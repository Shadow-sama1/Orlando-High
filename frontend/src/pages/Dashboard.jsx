import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (user?.role === 'student') {
        const response = await api.get(`/results/student/${user.id}`);
        setResults(response.data);
      }
      setLoading(false);
    };

    fetchResults();
  }, [user]);

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">No user data</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto py-10 px-4">
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.fullName}</h1>
          <p className="text-gray-600">Role: {user.role}</p>
          <p className="text-gray-600">Portal Number: {user.portalNumber}</p>
        </div>

        {user.role === 'student' && (
          <section className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Results</h2>
            {loading ? (
              <p>Loading results...</p>
            ) : results.length === 0 ? (
              <p>No results available yet.</p>
            ) : (
              <div className="grid gap-4">
                {results.map((result) => (
                  <div key={result.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold">{result.subject}</h3>
                      <span className="text-sm text-gray-500">{result.term} - {result.session}</span>
                    </div>
                    <p>Score: {result.score}</p>
                    <p>Grade: {result.grade}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {user.role === 'staff' && (
          <section className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Staff Controls</h2>
            <p>Upload and manage student results from the staff portal.</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Link to="/upload-results" className="border rounded-lg p-6 hover:bg-gray-50 transition-colors">
                <h3 className="font-semibold">Upload Results</h3>
                <p>Use the staff dashboard to submit scores for assigned students.</p>
              </Link>
              <Link to="/manage-students" className="border rounded-lg p-6 hover:bg-gray-50 transition-colors">
                <h3 className="font-semibold">Manage Students</h3>
                <p>Track your assigned classes and review student performance.</p>
              </Link>
            </div>
          </section>
        )}

        {user.role === 'admin' && (
          <section className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <Link to="/user-management" className="border rounded-lg p-6 hover:bg-gray-50 transition-colors">
                <h3 className="font-semibold">User Management</h3>
                <p>Manage student, staff, and admin accounts.</p>
              </Link>
              <div className="border rounded-lg p-6">
                <h3 className="font-semibold">Results Oversight</h3>
                <p>Review score submissions and audit results.</p>
              </div>
              <Link to="/analytics" className="border rounded-lg p-6 hover:bg-gray-50 transition-colors">
                <h3 className="font-semibold">Analytics</h3>
                <p>View academic trends, pass rates, and school performance.</p>
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
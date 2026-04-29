import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Analytics = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalStaff: 0,
    totalAdmins: 0,
    totalResults: 0,
    averageScore: 0,
    gradeDistribution: { A: 0, B: 0, C: 0, D: 0, F: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [usersResponse, resultsResponse] = await Promise.all([
          api.get('/users'),
          api.get('/results/all')
        ]);

        const users = usersResponse.data;
        const results = resultsResponse.data || [];

        const totalUsers = users.length;
        const totalStudents = users.filter(u => u.role === 'student').length;
        const totalStaff = users.filter(u => u.role === 'staff').length;
        const totalAdmins = users.filter(u => u.role === 'admin').length;
        const totalResults = results.length;
        const averageScore = results.length > 0 ? results.reduce((sum, r) => sum + r.score, 0) / results.length : 0;

        const gradeDistribution = results.reduce((acc, result) => {
          acc[result.grade] = (acc[result.grade] || 0) + 1;
          return acc;
        }, { A: 0, B: 0, C: 0, D: 0, F: 0 });

        setStats({
          totalUsers,
          totalStudents,
          totalStaff,
          totalAdmins,
          totalResults,
          averageScore: Math.round(averageScore * 100) / 100,
          gradeDistribution
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics:', error);
        // For now, just set basic user stats
        try {
          const usersResponse = await api.get('/users');
          const users = usersResponse.data;
          setStats({
            totalUsers: users.length,
            totalStudents: users.filter(u => u.role === 'student').length,
            totalStaff: users.filter(u => u.role === 'staff').length,
            totalAdmins: users.filter(u => u.role === 'admin').length,
            totalResults: 0,
            averageScore: 0,
            gradeDistribution: { A: 0, B: 0, C: 0, D: 0, F: 0 }
          });
        } catch (err) {
          console.error('Error fetching users:', err);
        }
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (user?.role !== 'admin') {
    return <div className="min-h-screen flex items-center justify-center">Access denied</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6">School Analytics</h1>

          {loading ? (
            <div className="text-center py-20">
              <p className="text-xl">Loading analytics...</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* User Statistics */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">User Statistics</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-6 rounded-lg text-center">
                    <h3 className="text-2xl font-bold text-blue-600">{stats.totalUsers}</h3>
                    <p className="text-blue-800">Total Users</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg text-center">
                    <h3 className="text-2xl font-bold text-green-600">{stats.totalStudents}</h3>
                    <p className="text-green-800">Students</p>
                  </div>
                  <div className="bg-yellow-50 p-6 rounded-lg text-center">
                    <h3 className="text-2xl font-bold text-yellow-600">{stats.totalStaff}</h3>
                    <p className="text-yellow-800">Staff</p>
                  </div>
                  <div className="bg-red-50 p-6 rounded-lg text-center">
                    <h3 className="text-2xl font-bold text-red-600">{stats.totalAdmins}</h3>
                    <p className="text-red-800">Admins</p>
                  </div>
                </div>
              </section>

              {/* Academic Performance */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Academic Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Overall Statistics</h3>
                    <div className="space-y-2">
                      <p><strong>Total Results:</strong> {stats.totalResults}</p>
                      <p><strong>Average Score:</strong> {stats.averageScore}%</p>
                      <p><strong>Pass Rate:</strong> {stats.totalResults > 0 ? Math.round(((stats.gradeDistribution.A + stats.gradeDistribution.B + stats.gradeDistribution.C) / stats.totalResults) * 100) : 0}%</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Grade Distribution</h3>
                    <div className="space-y-2">
                      {Object.entries(stats.gradeDistribution).map(([grade, count]) => (
                        <div key={grade} className="flex justify-between">
                          <span>Grade {grade}:</span>
                          <span className="font-semibold">{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Grade Distribution Chart */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Grade Distribution Chart</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-end space-x-4 h-64">
                    {Object.entries(stats.gradeDistribution).map(([grade, count]) => {
                      const height = stats.totalResults > 0 ? (count / stats.totalResults) * 100 : 0;
                      return (
                        <div key={grade} className="flex-1 flex flex-col items-center">
                          <div
                            className={`w-full bg-gradient-to-t rounded-t mb-2 ${
                              grade === 'A' ? 'from-green-400 to-green-600' :
                              grade === 'B' ? 'from-blue-400 to-blue-600' :
                              grade === 'C' ? 'from-yellow-400 to-yellow-600' :
                              grade === 'D' ? 'from-orange-400 to-orange-600' :
                              'from-red-400 to-red-600'
                            }`}
                            style={{ height: `${Math.max(height, 5)}%` }}
                          ></div>
                          <span className="text-sm font-semibold">{grade}</span>
                          <span className="text-xs text-gray-600">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Recent Activity */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Quick Insights</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-indigo-800">Student-Teacher Ratio</h4>
                    <p className="text-2xl font-bold text-indigo-600">
                      {stats.totalStaff > 0 ? Math.round(stats.totalStudents / stats.totalStaff) : 0}:1
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-800">Results per Student</h4>
                    <p className="text-2xl font-bold text-purple-600">
                      {stats.totalStudents > 0 ? Math.round(stats.totalResults / stats.totalStudents) : 0}
                    </p>
                  </div>
                  <div className="bg-teal-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-teal-800">Top Performers</h4>
                    <p className="text-2xl font-bold text-teal-600">
                      {stats.gradeDistribution.A} Grade A
                    </p>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
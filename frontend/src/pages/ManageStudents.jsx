import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const ManageStudents = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/users');
        const studentUsers = response.data.filter(u => u.role === 'student');
        setStudents(studentUsers);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching students:', error);
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const fetchStudentResults = async (studentId) => {
    try {
      const response = await api.get(`/results/student/${studentId}`);
      setResults(response.data);
      setSelectedStudent(students.find(s => s.id === studentId));
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };

  if (user?.role !== 'staff' && user?.role !== 'admin') {
    return <div className="min-h-screen flex items-center justify-center">Access denied</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6">Manage Students</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Students List */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Students</h2>
              {loading ? (
                <p>Loading students...</p>
              ) : students.length === 0 ? (
                <p>No students found.</p>
              ) : (
                <div className="space-y-2">
                  {students.map(student => (
                    <div
                      key={student.id}
                      onClick={() => fetchStudentResults(student.id)}
                      className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="font-semibold">{student.fullName}</h3>
                      <p className="text-sm text-gray-600">{student.portalNumber}</p>
                      <p className="text-sm text-gray-600">{student.email}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Student Details and Results */}
            <div>
              {selectedStudent ? (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Student Details</h2>
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold">{selectedStudent.fullName}</h3>
                    <p><strong>Portal Number:</strong> {selectedStudent.portalNumber}</p>
                    <p><strong>Email:</strong> {selectedStudent.email}</p>
                    <p><strong>Joined:</strong> {new Date(selectedStudent.createdAt).toLocaleDateString()}</p>
                  </div>

                  <h3 className="text-lg font-semibold mb-4">Academic Results</h3>
                  {results.length === 0 ? (
                    <p className="text-gray-600">No results available for this student.</p>
                  ) : (
                    <div className="space-y-3">
                      {results.map(result => (
                        <div key={result.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold">{result.subject}</h4>
                            <span className="text-sm text-gray-500">{result.term} - {result.session}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Score: {result.score}/100</span>
                            <span className={`px-2 py-1 rounded text-sm font-semibold ${
                              result.grade === 'A' ? 'bg-green-100 text-green-800' :
                              result.grade === 'B' ? 'bg-blue-100 text-blue-800' :
                              result.grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                              result.grade === 'D' ? 'bg-orange-100 text-orange-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              Grade: {result.grade}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-gray-500 mt-20">
                  <p>Select a student to view their details and results</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageStudents;
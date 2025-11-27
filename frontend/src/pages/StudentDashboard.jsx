import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PlayCircle, CheckCircle } from 'lucide-react';

const StudentDashboard = () => {
    const [enrollments, setEnrollments] = useState([]);
    const { token } = useAuth();

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const fetchEnrollments = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/enrollments/my-enrollments`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEnrollments(response.data);
        } catch (error) {
            console.error("Error fetching enrollments", error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">My Learning</h1>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {enrollments.map((enrollment) => (
                    <div key={enrollment.id} className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    {enrollment.completed ? (
                                        <CheckCircle className="h-6 w-6 text-green-500" />
                                    ) : (
                                        <PlayCircle className="h-6 w-6 text-indigo-500" />
                                    )}
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">
                                            {enrollment.course.category}
                                        </dt>
                                        <dd>
                                            <div className="text-lg font-medium text-gray-900">
                                                {enrollment.course.title}
                                            </div>
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-5 py-3">
                            <div className="text-sm">
                                <Link
                                    to={`/learn/${enrollment.id}`}
                                    className="font-medium text-indigo-600 hover:text-indigo-500"
                                >
                                    {enrollment.completed ? 'Review Course' : 'Continue Learning'}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                {enrollments.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        You haven't enrolled in any courses yet.
                        <br />
                        <Link to="/courses" className="text-indigo-600 hover:text-indigo-500 mt-2 inline-block">
                            Browse Courses
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;

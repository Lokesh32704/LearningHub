import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit, BookOpen, Users, BarChart } from 'lucide-react';

const AdminDashboard = () => {
    const [courses, setCourses] = useState([]);
    const { token, user } = useAuth();

    useEffect(() => {
        fetchCourses();
    }, []);

    const [totalEnrollments, setTotalEnrollments] = useState(0);

    useEffect(() => {
        fetchCourses();
        fetchTotalEnrollments();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses/my-courses`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCourses(response.data);
        } catch (error) {
            console.error("Error fetching courses", error);
        }
    };

    const fetchTotalEnrollments = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses/total-enrollments`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTotalEnrollments(response.data);
        } catch (error) {
            console.error("Error fetching total enrollments", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this course?")) {
            try {
                await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchCourses();
            } catch (error) {
                console.error("Error deleting course", error);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
                        <p className="text-gray-500 mt-1">Welcome back, {user?.name}!</p>
                    </div>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <Link to="/create-course" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-indigo-700 transition shadow-sm">
                            <Plus className="w-5 h-5 mr-2" />
                            Create Course
                        </Link>
                        <Link to="/create-quiz" className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 transition shadow-sm">
                            <Plus className="w-5 h-5 mr-2" />
                            Create Quiz
                        </Link>
                    </div>
                </div>

                {/* Stats Overview (Mock Data for now) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Courses</p>
                            <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
                        <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Enrollments</p>
                            <p className="text-2xl font-bold text-gray-900">{totalEnrollments}</p>
                        </div>
                    </div>
                </div>

                {/* Courses Grid */}
                <h2 className="text-xl font-bold text-gray-900 mb-6">Your Courses</h2>

                {courses.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-dashed border-gray-300">
                        <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No courses yet</h3>
                        <p className="text-gray-500 mb-6">Get started by creating your first course.</p>
                        <Link to="/create-course" className="text-indigo-600 font-semibold hover:text-indigo-800">
                            Create a Course &rarr;
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="px-2 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full">
                                            {course.category}
                                        </span>
                                        <div className="flex space-x-2">
                                            <button onClick={() => handleDelete(course.id)} className="text-gray-400 hover:text-red-600 transition">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{course.title}</h3>
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>

                                    <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                                        <Link
                                            to={`/manage-course/${course.id}`}
                                            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                                        >
                                            Manage Course &rarr;
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

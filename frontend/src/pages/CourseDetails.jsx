import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CourseDetails = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // In a real app, we'd have a getCourseById endpoint, but for now we can filter from all or add the endpoint
        // Let's assume we can fetch all and find, or better, add the endpoint to backend.
        // For simplicity, I'll fetch all and find. Ideally backend should have /courses/{id}
        fetchCourse();
    }, [id]);

    const fetchCourse = async () => {
        try {
            // Optimization: Add getCourseById to backend. For now, fetching all.
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses`);
            const foundCourse = response.data.find(c => c.id === parseInt(id));
            setCourse(foundCourse);
        } catch (error) {
            console.error("Error fetching course", error);
        }
    };

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setLoading(true);
        try {
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/enrollments/${id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            navigate('/my-courses');
        } catch (error) {
            console.error("Error enrolling", error);
            alert("Failed to enroll or already enrolled.");
        } finally {
            setLoading(false);
        }
    };

    if (!course) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-2xl leading-6 font-medium text-gray-900">
                        {course.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        {course.category}
                    </p>
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                    <dl className="sm:divide-y sm:divide-gray-200">
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Instructor</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                {course.instructor?.name}
                            </dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Description</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                {course.description}
                            </dd>
                        </div>
                    </dl>
                </div>
                <div className="px-4 py-5 sm:px-6 flex justify-end">
                    <button
                        onClick={handleEnroll}
                        disabled={loading}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        {loading ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;

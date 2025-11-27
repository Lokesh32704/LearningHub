import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Video, Trash2, ArrowLeft } from 'lucide-react';

const ManageCourse = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [newLessonTitle, setNewLessonTitle] = useState('');
    const [newLessonVideo, setNewLessonVideo] = useState(null);
    const [uploading, setUploading] = useState(false);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCourseDetails();
    }, [courseId]);

    const fetchCourseDetails = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Ideally we should have a getCourseById endpoint, but filtering for now
            const found = response.data.find(c => c.id === parseInt(courseId));
            if (found) {
                setCourse(found);
                setLessons(found.lessons || []);
            }
        } catch (error) {
            console.error("Error fetching course", error);
        }
    };

    const handleAddLesson = async (e) => {
        e.preventDefault();
        if (!newLessonVideo) {
            alert("Please select a video");
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('title', newLessonTitle);
        formData.append('video', newLessonVideo);

        try {
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/courses/${courseId}/lessons`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            // Refresh lessons
            fetchCourseDetails();
            setNewLessonTitle('');
            setNewLessonVideo(null);
            alert("Lesson added successfully!");
        } catch (error) {
            console.error("Error adding lesson", error);
            alert("Failed to add lesson");
        } finally {
            setUploading(false);
        }
    };

    if (!course) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <button onClick={() => navigate('/admin')} className="flex items-center text-indigo-600 mb-4 hover:text-indigo-800">
                <ArrowLeft className="w-5 h-5 mr-1" />
                Back to Dashboard
            </button>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
                    <p className="text-gray-500">Manage Lessons & Quizzes</p>
                </div>
                <button
                    onClick={() => navigate('/create-quiz')}
                    className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center hover:bg-green-700"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Create Quiz
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Add Lesson Form */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Add New Lesson</h2>
                    <form onSubmit={handleAddLesson} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Lesson Title</label>
                            <input
                                type="text"
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={newLessonTitle}
                                onChange={(e) => setNewLessonTitle(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Video File</label>
                            <input
                                type="file"
                                required
                                accept="video/*"
                                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                onChange={(e) => setNewLessonVideo(e.target.files[0])}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={uploading}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                        >
                            {uploading ? 'Uploading...' : 'Add Lesson'}
                        </button>
                    </form>
                </div>

                {/* Lessons List */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Existing Lessons</h2>
                    {lessons.length === 0 ? (
                        <p className="text-gray-500">No lessons added yet.</p>
                    ) : (
                        <ul className="divide-y divide-gray-200">
                            {lessons.map((lesson) => (
                                <li key={lesson.id} className="py-4 flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Video className="w-5 h-5 text-gray-400 mr-3" />
                                        <span className="text-gray-900 font-medium">{lesson.title}</span>
                                    </div>
                                    {/* Future: Add delete/edit functionality */}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Quizzes List */}
                <div className="bg-white p-6 rounded-lg shadow mt-8 md:mt-0 md:col-span-2">
                    <h2 className="text-xl font-semibold mb-4">Course Quizzes</h2>
                    <div className="border-t border-gray-200 pt-4">
                        {/* Assuming one quiz per course for now, but scalable */}
                        <button
                            onClick={() => navigate(`/quiz-results/${course.id}`)} // Passing courseId, but ideally quizId if multiple
                            className="text-indigo-600 hover:text-indigo-900 font-medium"
                        >
                            View Quiz Results
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageCourse;

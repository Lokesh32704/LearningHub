import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, ArrowLeft, PlayCircle, Lock } from 'lucide-react';

const LearningPage = () => {
    const { enrollmentId } = useParams();
    const [enrollment, setEnrollment] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [quiz, setQuiz] = useState(null);
    const { token } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchEnrollment();
    }, [enrollmentId]);

    const fetchEnrollment = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/enrollments/my-enrollments`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const found = response.data.find(e => e.id === parseInt(enrollmentId));
            if (found) {
                setEnrollment(found);
                if (found.course.lessons && found.course.lessons.length > 0) {
                    setCurrentLesson(found.course.lessons[0]);
                }
                fetchQuiz(found.course.id);
            }
        } catch (error) {
            console.error("Error fetching enrollment", error);
        }
    };

    const fetchQuiz = async (courseId) => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/course/${courseId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data && response.data.length > 0) {
                setQuiz(response.data[0]); // Assuming one quiz per course for now
                fetchQuizResult(response.data[0].id);
            }
        } catch (error) {
            console.error("Error fetching quiz", error);
        }
    };

    const [quizResult, setQuizResult] = useState(null);

    const fetchQuizResult = async (quizId) => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/${quizId}/result`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setQuizResult(response.data);
        } catch (error) {
            console.error("Error fetching quiz result", error);
        }
    };

    const markLessonAsCompleted = async () => {
        if (!currentLesson) return;
        setLoading(true);
        try {
            await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/v1/enrollments/${enrollmentId}/complete-lesson/${currentLesson.id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchEnrollment(); // Refresh to show updated status
        } catch (error) {
            console.error("Error marking lesson as complete", error);
        } finally {
            setLoading(false);
        }
    };

    if (!enrollment) return <div className="p-8 text-center">Loading...</div>;

    const completedLessonsCount = enrollment.completedLessonIds ? enrollment.completedLessonIds.length : 0;
    const totalLessonsCount = enrollment.course.lessons ? enrollment.course.lessons.length : 0;
    const isCurrentLessonCompleted = currentLesson && enrollment.completedLessonIds && enrollment.completedLessonIds.includes(currentLesson.id);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={() => navigate('/my-courses')} className="flex items-center text-indigo-600 mb-4 hover:text-indigo-800">
                <ArrowLeft className="w-5 h-5 mr-1" />
                Back to My Courses
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Video Player */}
                <div className="lg:col-span-2">
                    <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
                        <div className="aspect-w-16 aspect-h-9 bg-black">
                            {currentLesson ? (
                                <video
                                    key={currentLesson.id} // Force re-render on lesson change
                                    controls
                                    className="w-full h-full object-contain"
                                    src={currentLesson.videoUrl}
                                >
                                    Your browser does not support the video tag.
                                </video>
                            ) : (
                                <div className="flex items-center justify-center h-96 text-white">
                                    Select a lesson to start watching
                                </div>
                            )}
                        </div>
                        <div className="px-4 py-5 sm:px-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl leading-6 font-medium text-gray-900">
                                        {currentLesson ? currentLesson.title : enrollment.course.title}
                                    </h3>
                                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                        {enrollment.course.description}
                                    </p>
                                </div>
                                {currentLesson && (
                                    <button
                                        onClick={markLessonAsCompleted}
                                        disabled={loading || isCurrentLessonCompleted}
                                        className={`flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white ${isCurrentLessonCompleted ? 'bg-green-600 cursor-default' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                                    >
                                        {isCurrentLessonCompleted ? (
                                            <>
                                                <CheckCircle className="w-4 h-4 mr-2" />
                                                Completed
                                            </>
                                        ) : (
                                            'Mark as Completed'
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Playlist & Progress */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Progress Card */}
                    <div className="bg-white shadow sm:rounded-lg p-6">
                        <h4 className="text-lg font-medium text-gray-900 mb-4">Course Progress</h4>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-500">
                                {completedLessonsCount} of {totalLessonsCount} lessons completed
                            </span>
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${enrollment.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {enrollment.completed ? 'Completed' : 'In Progress'}
                            </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                            <div
                                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                                style={{ width: `${totalLessonsCount > 0 ? (completedLessonsCount / totalLessonsCount) * 100 : 0}%` }}
                            ></div>
                        </div>

                        {enrollment.completed && (
                            <div className="flex items-center justify-center text-green-600 mt-4">
                                <CheckCircle className="w-6 h-6 mr-2" />
                                <span className="font-medium">Course Completed!</span>
                            </div>
                        )}
                    </div>

                    {/* Playlist */}
                    <div className="bg-white shadow sm:rounded-lg overflow-hidden">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                            <h4 className="text-lg font-medium text-gray-900">Course Content</h4>
                        </div>
                        <ul className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                            {enrollment.course.lessons && enrollment.course.lessons.map((lesson, index) => {
                                const isLessonCompleted = enrollment.completedLessonIds && enrollment.completedLessonIds.includes(lesson.id);
                                return (
                                    <li
                                        key={lesson.id}
                                        className={`px-4 py-4 hover:bg-gray-50 cursor-pointer ${currentLesson?.id === lesson.id ? 'bg-indigo-50' : ''}`}
                                        onClick={() => setCurrentLesson(lesson)}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <PlayCircle className={`w-5 h-5 mr-3 ${currentLesson?.id === lesson.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                                                <div>
                                                    <p className={`text-sm font-medium ${currentLesson?.id === lesson.id ? 'text-indigo-900' : 'text-gray-900'}`}>
                                                        {index + 1}. {lesson.title}
                                                    </p>
                                                </div>
                                            </div>
                                            {isLessonCompleted && <CheckCircle className="w-4 h-4 text-green-500" />}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Quiz Section */}
                    {quiz && (
                        <div className="bg-white shadow sm:rounded-lg p-6">
                            <h4 className="text-lg font-medium text-gray-900 mb-4">Final Quiz</h4>
                            <p className="text-sm text-gray-500 mb-4">
                                Test your knowledge to complete the course.
                            </p>
                            <button
                                onClick={() => !quizResult && navigate(`/quiz/${quiz.id}`)}
                                disabled={!!quizResult}
                                className={`w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white ${quizResult ? 'bg-green-600 cursor-default' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                            >
                                {quizResult ? (
                                    <>
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Quiz Completed (Score: {quizResult.score}/{quizResult.totalQuestions})
                                    </>
                                ) : (
                                    'Take Quiz'
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LearningPage;

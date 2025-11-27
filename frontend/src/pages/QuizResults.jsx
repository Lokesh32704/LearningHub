import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft } from 'lucide-react';

const QuizResults = () => {
    const { courseId } = useParams(); // Using courseId to find the quiz first
    const [attempts, setAttempts] = useState([]);
    const [quiz, setQuiz] = useState(null);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchQuizAndAttempts();
    }, [courseId]);

    const fetchQuizAndAttempts = async () => {
        try {
            // First get the quiz for this course
            const quizResponse = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/course/${courseId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (quizResponse.data && quizResponse.data.length > 0) {
                const foundQuiz = quizResponse.data[0];
                setQuiz(foundQuiz);

                // Then get attempts for this quiz
                const attemptsResponse = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/${foundQuiz.id}/results`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setAttempts(attemptsResponse.data);
            }
        } catch (error) {
            console.error("Error fetching data", error);
        }
    };

    if (!quiz) return <div className="p-8 text-center">Loading or No Quiz Found...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={() => navigate(`/manage-course/${courseId}`)} className="flex items-center text-indigo-600 mb-4 hover:text-indigo-800">
                <ArrowLeft className="w-5 h-5 mr-1" />
                Back to Manage Course
            </button>

            <h1 className="text-3xl font-bold text-gray-900 mb-6">Quiz Results: {quiz.title}</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Student Name
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Score
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date Taken
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {attempts.map((attempt) => (
                            <tr key={attempt.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {attempt.user.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {attempt.user.email}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                        {attempt.score} / {attempt.totalQuestions}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(attempt.completedAt).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                        {attempts.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                                    No attempts yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default QuizResults;

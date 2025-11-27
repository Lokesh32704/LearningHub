import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle } from 'lucide-react';

const TakeQuiz = () => {
    const { quizId } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchQuiz();
        fetchQuizResult();
    }, [quizId]);

    const fetchQuiz = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/${quizId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setQuiz(response.data);
        } catch (error) {
            console.error("Error fetching quiz", error);
        }
    };

    const fetchQuizResult = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/${quizId}/result`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data) {
                setScore(response.data.score);
                setSubmitted(true);
            }
        } catch (error) {
            console.error("Error fetching quiz result", error);
        }
    };

    const handleOptionSelect = (questionId, option) => {
        setAnswers({ ...answers, [questionId]: option });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let calculatedScore = 0;
        quiz.questions.forEach(q => {
            if (answers[q.id] === q.correctAnswer) {
                calculatedScore++;
            }
        });
        setScore(calculatedScore);
        setSubmitted(true);

        try {
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/quizzes/${quizId}/submit`, {
                score: calculatedScore,
                totalQuestions: quiz.questions.length
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (error) {
            console.error("Error submitting quiz result", error);
        }
    };

    if (!quiz) return <div className="p-8 text-center">Loading...</div>;

    if (submitted) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-8 text-center">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Completed!</h2>
                    <p className="text-xl text-gray-600 mb-6">
                        You scored <span className="font-bold text-indigo-600">{score}</span> out of <span className="font-bold">{quiz.questions.length}</span>
                    </p>
                    <button
                        onClick={() => navigate('/my-courses')}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                    >
                        Back to My Courses
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">{quiz.title}</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
                {quiz.questions.map((question, index) => (
                    <div key={question.id} className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                            {index + 1}. {question.text}
                        </h3>
                        <div className="space-y-2">
                            {['A', 'B', 'C', 'D'].map((option) => (
                                <div key={option} className="flex items-center">
                                    <input
                                        type="radio"
                                        name={`question-${question.id}`}
                                        id={`q${question.id}-${option}`}
                                        className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300"
                                        checked={answers[question.id] === option}
                                        onChange={() => handleOptionSelect(question.id, option)}
                                        required
                                    />
                                    <label htmlFor={`q${question.id}-${option}`} className="ml-3 block text-sm font-medium text-gray-700">
                                        {question[`option${option}`]}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Submit Quiz
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TakeQuiz;

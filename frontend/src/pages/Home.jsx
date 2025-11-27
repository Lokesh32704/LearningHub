import { Link } from 'react-router-dom';
import { BookOpen, Users, Clock, Star, CheckCircle } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            {/* Hero Section */}
            <div className="relative bg-gray-900 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover opacity-30"
                        src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80"
                        alt="Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
                            Master Your Craft with <span className="text-indigo-500">LearningHub</span>
                        </h1>
                        <p className="mt-6 text-xl text-gray-300 max-w-2xl leading-relaxed">
                            Elevate your skills with world-class courses taught by industry experts. Join a community of learners and start your journey today.
                        </p>
                        <div className="mt-10 flex gap-4">
                            <Link to="/signup" className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30">
                                Get Started
                            </Link>
                            <Link to="/courses" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg font-semibold text-lg hover:bg-white/20 transition-all">
                                Browse Courses
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section - Glassmorphism */}
            <div className="relative -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/50">
                        <div className="bg-indigo-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                            <BookOpen className="w-7 h-7 text-indigo-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Content</h3>
                        <p className="text-gray-600 leading-relaxed">Curated courses across multiple disciplines to keep you ahead of the curve.</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/50">
                        <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                            <Users className="w-7 h-7 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Instructors</h3>
                        <p className="text-gray-600 leading-relaxed">Learn directly from industry professionals and experienced mentors.</p>
                    </div>
                    <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/50">
                        <div className="bg-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                            <Clock className="w-7 h-7 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Lifetime Access</h3>
                        <p className="text-gray-600 leading-relaxed">Study at your own pace with unlimited access to all your enrolled courses.</p>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Trusted by Learners Worldwide
                        </h2>
                        <p className="mt-4 text-xl text-gray-500">
                            Don't just take our word for it. Here's what our students have to say.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah Johnson",
                                role: "UX Designer",
                                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                                quote: "LearningHub transformed my career. The courses are practical, up-to-date, and the instructors are amazing."
                            },
                            {
                                name: "Michael Chen",
                                role: "Software Engineer",
                                image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                                quote: "The best platform for learning new tech stacks. I went from zero to hero in React thanks to LearningHub."
                            },
                            {
                                name: "Emily Davis",
                                role: "Marketing Specialist",
                                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                                quote: "I love the flexibility. I can learn whenever I want, and the community support is fantastic."
                            }
                        ].map((testimonial, index) => (
                            <div key={index} className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100">
                                <div className="flex items-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
                                <div className="flex items-center">
                                    <img className="h-12 w-12 rounded-full object-cover" src={testimonial.image} alt={testimonial.name} />
                                    <div className="ml-4">
                                        <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-700">
                <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        <span className="block">Ready to dive in?</span>
                        <span className="block">Start your free trial today.</span>
                    </h2>
                    <p className="mt-4 text-lg leading-6 text-indigo-200">
                        Join thousands of learners who are already building their future with LearningHub.
                    </p>
                    <Link
                        to="/signup"
                        className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto"
                    >
                        Sign up for free
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
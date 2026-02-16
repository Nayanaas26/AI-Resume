import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Video, BarChart2, ArrowRight } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Code className="h-8 w-8 text-indigo-600" />
                            <span className="ml-2 text-xl font-bold text-gray-900">Placement Prep</span>
                        </div>
                        <div className="flex items-center">
                            <Link to="/login" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Log in</Link>
                            <Link to="/dashboard" className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium">Get Started</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Ace Your</span>{' '}
                                    <span className="block text-indigo-600 xl:inline">Placement</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Practice coding problems, simulate mock interviews, and track your progress to land your dream job. The all-in-one platform for placement readiness.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link
                                            to="/dashboard"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg"
                                        >
                                            Get Started <ArrowRight className="ml-2 h-5 w-5" />
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link
                                            to="/demo"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg"
                                        >
                                            Live Demo
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-gray-50 flex items-center justify-center">
                    {/* Simple geometric illustration placeholder */}
                    <div className="relative w-full h-64 sm:h-72 md:h-96 lg:h-full flex items-center justify-center">
                        <div className="absolute w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000 top-20 left-20"></div>
                        <div className="absolute w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000 top-20 right-20"></div>
                        <div className="relative z-10 glass-card p-8 rounded-2xl bg-white/80 backdrop-blur shadow-xl border border-white/20 max-w-sm mx-auto">
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600"><Code size={20} /></div>
                                <div>
                                    <div className="h-2.5 bg-gray-200 rounded-full w-24 mb-2"></div>
                                    <div className="h-2 bg-gray-100 rounded-full w-16"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 bg-gray-100 rounded-full w-full"></div>
                                <div className="h-2 bg-gray-100 rounded-full w-5/6"></div>
                                <div className="h-2 bg-gray-100 rounded-full w-4/6"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need to prepare
                        </p>
                    </div>

                    <div className="mt-10">
                        <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                            <div className="relative bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                        <Code className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Practice Problems</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-gray-500">
                                    Access a curated list of coding problems sorted by difficulty and topic. Solve them in our integrated code editor.
                                </dd>
                            </div>

                            <div className="relative bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                        <Video className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Mock Interviews</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-gray-500">
                                    Simulate real interview scenarios with AI-driven or peer-to-peer mock interviews to boost your confidence.
                                </dd>
                            </div>

                            <div className="relative bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                        <BarChart2 className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Track Progress</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-gray-500">
                                    Visualize your preparation journey with detailed analytics. Identify weak areas and focus your efforts.
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white mt-auto">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
                    <div className="flex justify-center space-x-6 md:order-2">
                        <Link to="#" className="text-gray-400 hover:text-gray-500">About</Link>
                        <Link to="#" className="text-gray-400 hover:text-gray-500">Contact</Link>
                        <Link to="#" className="text-gray-400 hover:text-gray-500">Privacy</Link>
                    </div>
                    <div className="mt-8 md:mt-0 md:order-1">
                        <p className="text-center text-base text-gray-400">
                            &copy; 2026 Placement Readiness Platform. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;

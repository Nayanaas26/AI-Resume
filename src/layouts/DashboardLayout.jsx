import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Code,
    FileText,
    BookOpen,
    User,
    Menu
} from 'lucide-react';

const DashboardLayout = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Practice', href: '/dashboard/practice', icon: Code },
        { name: 'Assessments', href: '/dashboard/assessments', icon: FileText },
        { name: 'Resources', href: '/dashboard/resources', icon: BookOpen },
        { name: 'Profile', href: '/dashboard/profile', icon: User },
    ];

    const isActive = (path) => {
        return location.pathname === path || (path !== '/dashboard' && location.pathname.startsWith(path));
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar - Desktop */}
            <div className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-gray-200 fixed h-full z-10">
                <div className="flex items-center h-16 px-6 border-b border-gray-200">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
                        <Code className="h-6 w-6" />
                        <span>Placement Prep</span>
                    </Link>
                </div>
                <div className="flex-1 flex flex-col overflow-y-auto pt-5 pb-4">
                    <nav className="mt-5 px-4 space-y-1">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${isActive(item.href)
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <item.icon
                                    className={`mr-3 flex-shrink-0 h-5 w-5 ${isActive(item.href) ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-500'
                                        }`}
                                />
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
                    <div className="flex items-center">
                        <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                            NP
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-700">Nayan Patel</p>
                            <p className="text-xs font-medium text-gray-500">View profile</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:pl-64">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3">
                    <Link to="/" className="font-bold text-lg text-indigo-600">Placement Prep</Link>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-b border-gray-200">
                        <nav className="px-2 pt-2 pb-3 space-y-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(item.href)
                                            ? 'bg-indigo-50 text-indigo-600'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center">
                                        <item.icon className="mr-3 h-5 w-5" />
                                        {item.name}
                                    </div>
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}

                {/* Dashboard Header - Desktop */}
                <header className="hidden md:flex bg-white shadow-sm h-16 items-center px-8 justify-between">
                    <h1 className="text-2xl font-bold text-gray-900">
                        {navigation.find(n => isActive(n.href))?.name || 'Dashboard'}
                    </h1>
                    <div className="flex items-center space-x-4">
                        {/* Add header actions here if needed */}
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;

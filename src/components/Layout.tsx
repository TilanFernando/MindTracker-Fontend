import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Instructions', path: '/instructions' },
        { name: 'Predict', path: '/predict' },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-1.5 sm:gap-2 group">
                        <div className="bg-primary-600 p-1 sm:p-1.5 rounded-lg group-hover:bg-primary-700 transition-colors">
                            <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <span className="text-base sm:text-xl font-bold text-slate-900 tracking-tight">MindTracker</span>
                    </Link>

                    <nav className="flex items-center gap-0.5 sm:gap-1 md:gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${location.pathname === link.path
                                    ? 'text-primary-600 bg-primary-50'
                                    : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="flex-grow">
                {children}
            </main>

            <footer className="bg-white border-t border-slate-200 py-6 sm:py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
                        <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" />
                            <span className="font-semibold text-sm sm:text-base text-slate-700">MindTracker</span>
                        </div>
                        <p className="text-slate-500 text-xs sm:text-sm text-center">
                            &copy; {new Date().getFullYear()} MindTracker. All rights reserved. Final Year Project (20211573).
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;

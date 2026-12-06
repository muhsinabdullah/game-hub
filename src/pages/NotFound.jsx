import React from 'react';
import { Link } from 'react-router';
import logo from '../assets/Logo.jpg';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-base-200/50">
            <div className="card w-full max-w-lg bg-base-100 border border-base-300 shadow-xl text-center">
                <div className="card-body p-8 sm:p-12 items-center">
                    {/* Brand Logo */}
                    <img
                        src={logo}
                        alt="GameHub Logo"
                        className="w-14 h-14 object-cover rounded-2xl mb-4 shadow-sm"
                    />

                    {/* 404 Heading */}
                    <h1 className="text-7xl sm:text-8xl font-black text-primary tracking-tight">
                        404
                    </h1>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                        Page Not Found
                    </h2>

                    <p className="text-sm sm:text-base text-base-content/70 mt-3 max-w-md">
                        Game Over! The page you are looking for doesn&apos;t exist, has been moved, or the URL is incorrect.
                    </p>

                    {/* Navigation Actions */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-8 w-full">
                        <Link to="/" className="btn btn-primary px-6">
                            Back to Home
                        </Link>
                        <Link to="/games" className="btn btn-outline px-6">
                            Browse All Games
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
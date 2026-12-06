import React from 'react';
import logo from '../assets/Logo.jpg';

const Logo = () => {
    return (
        <a href="/" className="flex items-center gap-3 w-fit">
            <img 
                src={logo} 
                alt="GameHub Logo" 
                className="w-10 h-10 object-cover rounded-lg" 
            />
            <span className="text-2xl sm:text-3xl font-bold tracking-tight">
                GameHub
            </span>
        </a>
    );
};

export default Logo;
import React, { useState, useEffect } from 'react';
import '../index.css';


const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="fais text-xl sm:text-2xl font-bold text-gray-600">
                        SK FAISAL RABANI
                    </div>

                    <div className="hidden md:flex space-x-6 lg:space-x-8">
                        {['home','about','skills','projects','contact'].map((sec) => (
                            <button 
                                key={sec}
                                onClick={() => scrollToSection(sec)}
                                className="font-bold text-gray-600 hover:text-gray-500 transition-colors duration-300 text-sm lg:text-base"
                            >
                                {sec.charAt(0).toUpperCase() + sec.slice(1)}
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-gray-700 hover:text-purple-600 focus:outline-none"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
                        <div className="flex flex-col space-y-3 px-4 py-2">
                            {['home','about','skills','projects','contact'].map((sec) => (
                                <button 
                                    key={sec}
                                    onClick={() => scrollToSection(sec)}
                                    className="text-gray-700 hover:text-purple-600 transition-colors duration-300 text-left py-2"
                                >
                                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

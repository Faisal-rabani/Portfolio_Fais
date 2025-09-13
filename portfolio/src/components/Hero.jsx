import React from 'react';
import '../index.css';
import faisal from '../components/Faisalim.jpeg';

const Hero = () => (
    <section id="home" className="min-h-screen flex items-center pt-20 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto w-full">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="main_con_img slide-in-left order-2 md:order-1">
                    <div className="contaner_img relative">
                        <div className="img2 ">
                            <img src={faisal} alt="" />
                        </div>
                        
                    </div>
                </div>
                <div className="slide-in-right space-y-4 sm:space-y-6 order-1 md:order-2 text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                        Hi, I'm <span className="text-purple-600">Faisal</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light">
                        Full-Stack Developer | Python, Flask & React
                    </p>
                    <p className="text-base sm:text-lg text-gray-500 max-w-lg mx-auto md:mx-0">
                        I create beautiful, responsive web applications with modern technologies. 
                        Passionate about clean code and user experience.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                        <button 
                            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
                        >
                            View Projects
                        </button>
                        <button 
                            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                            className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base"
                        >
                            Contact Me
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default Hero;

import React from 'react';

const About = () => (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center fade-in">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                    About Me
                </h2>
                <div className="w-16 sm:w-20 lg:w-24 h-1 bg-purple-600 mx-auto mb-8 sm:mb-10 lg:mb-12"></div>
                
                <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                     Driven by a passion for creating innovative and impactful web solutions, I am a dedicated web developer with expertise in both front-end and back-end technologies. I specialize in crafting seamless, user-centric experiences that not only solve real-world problems but also enhance user engagement and satisfaction.
                    </p>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                       With a strong foundation in modern frameworks and a keen eye for design, I aim to bridge the gap between functionality and aesthetics. My goal is to continuously learn and grow, delivering high-quality, scalable web applications.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-6 sm:pt-8">
                        {/* View Resume Button */}
                        <a
                            href="/Sk Faisal rabani.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                        >
                            View Resume
                        </a>

                        {/* Hire Me Button */}
                        <button className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base">
                            Hire Me
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default About;

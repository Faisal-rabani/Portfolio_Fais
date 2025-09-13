import React from 'react';
import "../index.css"
const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "WorldPoP",
            description: "WorldPop is a web application built with React.js and Python Flask, using MySQL for data management. It displays GDP and population data of countries worldwide, and includes an easy-to-use search bar for quickly finding information on any country.",
            tech: ["React", "Flask", "MySQL", "Python"],
            image: "💻"
        },
        {
            id: 2,
            title: "JokeWaY",
            description: "Jokeway is a multi-language joke platform where users can read and post jokes in English, Roman script, and Hindi. It’s built using Python Flask, Jinja2 Templates, and MySQL, connecting to a database to store and retrieve the jokes.",
            tech: ["React", "Flask", "Jinja2 Templates", "MYSQL"],
            image: "📋"
        },
        {
            id: 3,
            title: "SagaBOT",
            description: "I have built a chatbot called SaraBot using Python Flask for the backend and ReactJS for the frontend. It connects through an API, gives real-time responses, and you want to integrate it into your personal.",
            tech: ["React", "API Integration", "Flask", "Tailwind"],
            image: "🤖"
        }
    ];

    return (
        <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-14 lg:mb-16 fade-in">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                        Projects
                    </h2>
                    <div className="w-16 sm:w-20 lg:w-24 h-1 bg-purple-600 mx-auto mb-6 sm:mb-8"></div>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                        Here are some of my recent projects that showcase my skills in 
                        full-stack development and problem-solving.
                    </p>
                </div>

                <div className="space-y-12 sm:space-y-16 lg:space-y-20">
                    {projects.map((project, index) => (
                        <div key={project.id} className={`project-card grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                            <div className={`${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                                <div className="bg-gray-50 rounded-2xl shadow-xl p-6 sm:p-8 project-image">
                                    <div className="text-6xl sm:text-7xl lg:text-8xl text-center mb-3 sm:mb-4">{project.image}</div>
                                    <div className="bg-gray-800 h-3 sm:h-4 rounded mb-2"></div>
                                    <div className="bg-gray-600 h-2 sm:h-3 rounded mb-2 w-3/4"></div>
                                    <div className="bg-gray-400 h-2 sm:h-3 rounded w-1/2"></div>
                                </div>
                            </div>
                            
                            <div className={`space-y-4 sm:space-y-6 text-center md:text-left ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">{project.title}</h3>
                                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                    {project.tech.map((tech, techIndex) => (
                                        <span key={techIndex} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <button className="git_but bg-purple-600 hover:bg-purple-700 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                                   <a href="https://github.com/Faisal-rabani?tab=repositories"> Case Study</a>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

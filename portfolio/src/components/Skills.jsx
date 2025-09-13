import React, { useState, useEffect } from 'react';
import { FaReact, FaPython, FaGithub, FaFilePowerpoint } from "react-icons/fa";
import { DiJavascript, DiMysql } from "react-icons/di";
import { SiFlask,  SiPostman, SiMongodb, SiTailwindcss,  SiJinja } from "react-icons/si";
import '../index.css'
const Skills = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.3 }
        );

        const skillsSection = document.getElementById('skills');
        if (skillsSection) observer.observe(skillsSection);

        return () => observer.disconnect();
    }, []);

    const skillCategories = [
        {
            title: "Frontend",
            icon: "🎨",
            skills: [
                { name: "React", level: 90 },
                { name: "JavaScript", level: 85 },
                { name: "HTML/CSS", level: 95 },
                { name: "Tailwind CSS", level: 88 }
            ]
        },
        {
            title: "Backend",
            icon: "⚙️",
            skills: [
                { name: "Python", level: 92 },
                { name: "Flask", level: 85 },
                { name: "REST APIs", level: 88 }
            ]
        },
        {
            title: "Database",
            icon: "🗄️",
            skills: [
                { name: "MySQL", level: 82 },
                { name: "MongoDB", level: 75 },
              
            ]
        },
        {
            title: "Tools & Others",
            icon: "🛠️",
            skills: [
                { name: "Git", level: 90 },
                { name: "GitHub", level: 75 },
                { name: "PostMan", level: 80 },
                {name: "Prompt AI", level:97}
                
            ]
        }
    ];

    const ProgressBar = ({ skill, index }) => (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                <span className="text-sm text-gray-500">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 100}ms`
                    }}
                ></div>
            </div>
        </div>
    );

    return (
        <section id="skills" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-14 lg:mb-16 fade-in">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                        Skills
                    </h2>
                    <div className="w-16 sm:w-20 lg:w-24 h-1 bg-purple-600 mx-auto mb-6 sm:mb-8"></div>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                        Here are the technologies and tools I work with to bring ideas to life.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
                            <div className="text-center mb-4 sm:mb-6">
                                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{category.icon}</div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-800">{category.title}</h3>
                            </div>
                            <div className="space-y-3 sm:space-y-4">
                                {category.skills.map((skill, skillIndex) => (
                                    <ProgressBar
                                        key={skillIndex}
                                        skill={skill}
                                        index={categoryIndex * 4 + skillIndex}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 sm:mt-14 lg:mt-16">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 text-center mb-6 sm:mb-8">
                        Technologies I Work With
                    </h3>
                    <div className="skil_con grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
                        {[
                            { name: "React", icon: <FaReact /> },
                            { name: "Python", icon: <FaPython /> },
                            { name: "JavaScript", icon: <DiJavascript /> },
                            { name: "Flask", icon: <SiFlask /> },
                            { name: "Git", icon: <FaGithub /> },
                            { name: "Github", icon: <FaGithub />},
                            {name: "MySQL", icon: <DiMysql />},
                            { name: "PostMan", icon: <SiPostman /> },
                            { name: "Power BI", icon: <FaFilePowerpoint /> },
                            { name: "MongoDB", icon: <SiMongodb /> },
                            { name: "Tailwind", icon: <SiTailwindcss /> },
                            { name: "Jinja2", icon: <SiJinja />}
                        ].map((tech, index) => (
                            <div key={index} className="bg-white rounded-lg p-3 sm:p-4 text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                                <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{tech.icon}</div>
                                <div className="text-xs sm:text-sm font-medium text-gray-700">{tech.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;

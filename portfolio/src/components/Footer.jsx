import React from 'react';
import "../index.css"
import { FaLinkedin, FaGithub } from "react-icons/fa";
const Footer = () => (
    <footer className="bg-gray-800 text-white py-8 sm:py-10 lg:py-12">
        <div className="main_con max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className='fot_con1'>
            <h1 className="text-gray-300 font-bold">SK FAISAL RABANI</h1>
             <p className="text-gray-400 text-sm sm:text-base py-2">
                
                    A Frontend focused Web Developer building the 
                    <br /> Frontend of Websites and Web Applications that <br />
                     leads to the success of the overall product
                </p>
                </div>
            <div className="fot_con2 text-center"> 
                       <h2 className='font-bold mb-2 text-2xl py-1 '>SOCIAL</h2>
                <div className="flex justify-center space-x-4 sm:space-x-6 mb-6 sm:mb-8">
                    <a href="https://github.com/Faisal-rabani?tab=repositories" className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl">
                       <FaGithub />
                    </a>
                    <a href="linkedin.com/in/sk-faisal-rabani-288760367" className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl">
                       <FaLinkedin />
                    </a>
                    
                </div>
               
            </div>
        </div>
     <h6 className="text-gray-400 text-center text-xs py-4">
  © Copyright 2025. Made by{" "}
  <a href="#home" className="text-white hover:underline underline">
    SK FAISAL RABANI
  </a>
</h6>

    </footer>
);

export default Footer;

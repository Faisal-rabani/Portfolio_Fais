import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you ${formData.name}! Send the massege Email`);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-14 lg:mb-16 fade-in">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                        Contact
                    </h2>
                    <div className="w-16 sm:w-20 lg:w-24 h-1 bg-purple-600 mx-auto mb-6 sm:mb-8"></div>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                        Have a project in mind? Let's work together to bring your ideas to life.
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Num
                            </label>
                           
                        </div>
                         <h5> +91 7008452720</h5>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                         <h5>faisalrabani631@gmail.com</h5>
                        </div>
                        
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                Message you
                            </label>
                            <h5>Hello, glad you visited the portfolio site. If you liked what you saw, feel free to get in touch.</h5>
                        </div>
                        
                        <button
                            type="submit"
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
                        >
                            Send Message Email Or Call this Num
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

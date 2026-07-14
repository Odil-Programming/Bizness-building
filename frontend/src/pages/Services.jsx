import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getServices } from '../api';

const Services = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        getServices()
            .then(data => setServices(data))
            .catch(error => console.error("Error fetching services:", error));
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <section className="bg-primary text-white py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Industrial Services</h1>
                        <p className="text-xl opacity-90">High-performance solutions for heavy industry and logistics.</p>
                    </div>
                </section>

                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        {services.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {services.map(service => (
                                    <div key={service.id} className="bg-gray-50 rounded-lg p-8 shadow hover:shadow-lg transition duration-300 border border-gray-100">
                                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 text-indigo-600">
                                            {service.icon ? (
                                                <img src={service.icon} alt={service.title} className="w-10 h-10" />
                                            ) : (
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                                </svg>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center text-gray-500">Loading services...</div>
                        )}
                    </div>
                </section>

                <section className="bg-secondary py-16 text-white text-center">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-4">Ready to start your project?</h2>
                        <p className="mb-8 text-lg">Request a Consultation.</p>
                        <a href="/contact" className="bg-white text-secondary font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition inline-block">
                            Consultation
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Services;

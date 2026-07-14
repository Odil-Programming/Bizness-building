import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectsGallery from '../components/ProjectsGallery';
import ConstructionProcess from '../components/ConstructionProcess';
import Testimonials from '../components/Testimonials';
import api from '../api';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('contact/', formData);
            setSubmitted(true);
            setFormData({ name: '', phone: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section id="hero" className="bg-primary text-white py-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-900 opacity-50"></div>
                    <div className="container mx-auto px-4 text-center relative z-10">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-down">Building the Future with Precision</h1>
                        <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto">
                            Engineering excellence and architectural innovation since 2010. We turn blueprints into landmarks.
                        </p>
                        <a href="#projects" className="bg-secondary text-white font-bold py-4 px-10 rounded-full hover:bg-white hover:text-primary transition transform hover:scale-105 inline-flex items-center">
                            REQUEST A QUOTE <ArrowRight className="ml-2 w-5 h-5" />
                        </a>
                    </div>
                </section>

                {/* About Section - Brief */}
                <section id="about" className="py-20 bg-white">
                    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-800 mb-6">Building Excellence Since 2010</h2>
                            <p className="text-gray-600 mb-6 text-lg">
                                DreamBuilder is more than just a construction company. We are creators of lifestyle.
                                Our mission is to deliver high-quality living spaces that combine aesthetic appeal with functional design.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="text-secondary mr-3" /> Certified Materials
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="text-secondary mr-3" /> 5-Year Structural Warranty
                                </li>
                                <li className="flex items-center text-gray-700">
                                    <CheckCircle className="text-secondary mr-3" /> On-Time Delivery
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                            {/* Placeholder for About Image */}
                            <span className="text-gray-400">About Us Image</span>
                        </div>
                    </div>
                </section>

                {/* Construction Process */}
                <ConstructionProcess />

                {/* Projects Section */}
                <ProjectsGallery />

                {/* Testimonials */}
                <Testimonials />

                {/* Contact Section */}
                <section id="contact" className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                                Get a Free Consultation
                            </h2>

                            {submitted ? (
                                <div className="bg-green-100 text-green-700 p-6 rounded-lg text-center">
                                    <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                                    <p>Your message has been sent. We will contact you shortly.</p>
                                    <button onClick={() => setSubmitted(false)} className="mt-4 text-green-800 underline">Send another message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition h-32"
                                            placeholder="I'm interested in..."
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className={`w-full bg-primary text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-900 transition flex items-center justify-center ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {submitting ? 'Sending...' : 'Send Request'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../api';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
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
                <section className="bg-primary text-white py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                        <p className="text-xl opacity-90">We'd love to hear from you. Let's discuss your dream project.</p>
                    </div>
                </section>

                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-8">Get In Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="bg-indigo-100 p-3 rounded-full text-indigo-600 mr-4">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">Our Office</h3>
                                        <p className="text-gray-600">123 Construction Ave, Suite 100<br />Cityville, ST 12345</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-indigo-100 p-3 rounded-full text-indigo-600 mr-4">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">Phone</h3>
                                        <p className="text-gray-600">+998 93 504 45 09</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-indigo-100 p-3 rounded-full text-indigo-600 mr-4">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">Email</h3>
                                        <p className="text-gray-600">info@dreambuilder.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-indigo-100 p-3 rounded-full text-indigo-600 mr-4">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">Working Hours</h3>
                                        <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 4:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-12 bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                                <iframe width="500" height="300" allow="geolocation" src="https://api.maptiler.com/maps/outdoor-v4/?key=zz48rBVZdj5Oajvz9HjO#0.8/5.85006/2.06534"></iframe>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-gray-50 p-8 rounded-xl shadow-lg border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
                            {submitted ? (
                                <div className="bg-green-100 text-green-700 p-6 rounded-lg text-center h-full flex flex-col justify-center">
                                    <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                                    <p>Your message has been sent successfully.</p>
                                    <button onClick={() => setSubmitted(false)} className="mt-4 text-green-800 underline font-semibold">Send another message</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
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
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                            placeholder="+998 93 504 45 09"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition h-32"
                                            placeholder="How can we help you?"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className={`w-full bg-primary text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-900 transition flex items-center justify-center ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {submitting ? 'Sending...' : 'Send Message'}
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

export default Contact;

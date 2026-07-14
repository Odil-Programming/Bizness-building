import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { getTeam } from '../api';
import { CheckCircle } from 'lucide-react';

const About = () => {
    const [team, setTeam] = useState([]);

    useEffect(() => {
        getTeam()
            .then(data => setTeam(data))
            .catch(error => console.error("Error fetching team:", error));
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                {/* Hero */}
                <section className="bg-primary text-white py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">About DreamBuilder</h1>
                        <p className="text-xl opacity-90">Building trust, one project at a time.</p>
                    </div>
                </section>

                {/* Company Story */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Founded in 2010, DreamBuilder began with a simple mission: to construct homes that are not just structures, but sanctuaries. Over the past decade, we have grown from a small local contractor to a premier construction firm, renowned for our commitment to quality, innovation, and customer satisfaction.
                            </p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                We believe that every project is a partnership. We work closely with our clients to understand their vision and bring it to life with precision and care. Our portfolio includes luxury residences, modern apartments, and sustainable eco-homes.
                            </p>
                        </div>
                        <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                            <span className="text-gray-400">Company History Image</span>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Core Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-lg shadow text-center">
                                <div className="text-secondary mb-4 flex justify-center"><CheckCircle size={48} /></div>
                                <h3 className="text-xl font-bold mb-2">Quality First</h3>
                                <p className="text-gray-600">We never compromise on materials or craftsmanship.</p>
                            </div>
                            <div className="bg-white p-8 rounded-lg shadow text-center">
                                <div className="text-secondary mb-4 flex justify-center"><CheckCircle size={48} /></div>
                                <h3 className="text-xl font-bold mb-2">Transparency</h3>
                                <p className="text-gray-600">Clear communication and honest pricing at every step.</p>
                            </div>
                            <div className="bg-white p-8 rounded-lg shadow text-center">
                                <div className="text-secondary mb-4 flex justify-center"><CheckCircle size={48} /></div>
                                <h3 className="text-xl font-bold mb-2">Innovation</h3>
                                <p className="text-gray-600">Adopting the latest technologies for efficient building.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Meet Our Team</h2>
                        {team.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {team.map(member => (
                                    <div key={member.id} className="text-center group">
                                        <div className="relative overflow-hidden rounded-lg mb-4 mx-auto w-64 h-64 bg-gray-200">
                                            {member.photo ? (
                                                <img src={member.photo} alt={member.name} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">No Photo</div>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                        <p className="text-indigo-600 font-medium">{member.role}</p>
                                        <p className="text-gray-500 text-sm mt-2">{member.bio}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-gray-500">Team members loading...</p>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default About;

import React from 'react';
import { Home, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-12 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center text-2xl font-bold mb-4">
                            <Home className="mr-2 text-secondary" />
                            <span>APEX BUILDER</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Building dreams into reality. Quality homes and apartments for modern living.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-secondary">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#about" className="text-gray-300 hover:text-white transition">About Us</a></li>
                            <li><a href="#projects" className="text-gray-300 hover:text-white transition">Projects</a></li>
                            <li><a href="#advantages" className="text-gray-300 hover:text-white transition">Services</a></li>
                            <li><a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-secondary">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 mr-3 text-gray-400 mt-1" />
                                <span className="text-gray-300">123 Construction Ave, Suite 100<br />Cityville, ST 12345</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 mr-3 text-gray-400" />
                                <span className="text-gray-300">+998 93 504 45 09</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 mr-3 text-gray-400" />
                                <span className="text-gray-300">info@dreambuilder.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-secondary">Follow Us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-secondary hover:text-dark transition">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-secondary hover:text-dark transition">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-secondary hover:text-dark transition">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} DreamBuilder Construction. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

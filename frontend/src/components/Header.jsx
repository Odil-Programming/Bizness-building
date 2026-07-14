import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Home } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center text-primary font-bold text-xl">
                        <Home className="mr-2" />
                        <span>APEX BUILDER</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-primary transition">Home</Link>
                        <Link to="/about" className="text-gray-600 hover:text-primary transition">About</Link>
                        <Link to="/services" className="text-gray-600 hover:text-primary transition">Services</Link>
                        <Link to="/catalog" className="text-gray-600 hover:text-primary transition">Catalog</Link>
                        <Link to="/contact" className="text-gray-600 hover:text-primary transition">Contact</Link>
                    </nav>

                    {/* Contact Info (Desktop) */}
                    <button className='title'>
                        <div className="hidden md:flex items-center text-secondary font-semibold">
                            <Phone className="w-4 h-4 mr-2" />
                            <span>+998 93 504 45 09</span>
                        </div>
                    </button>


                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary focus:outline-none">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md">Home</Link>
                        <Link to="/about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md">About</Link>
                        <Link to="/services" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md">Services</Link>
                        <Link to="/catalog" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md">Catalog</Link>
                        <Link to="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md">Contact</Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;

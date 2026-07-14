import React, { useEffect, useState } from 'react';
import { getTestimonials } from '../api';

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        getTestimonials()
            .then(data => setTestimonials(data))
            .catch(error => console.error("Error fetching testimonials:", error));
    }, []);

    if (testimonials.length === 0) return null;

    return (
        <section className="py-16 bg-gray-50" id="testimonials">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">What Our Clients Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                            <div className="flex items-center mb-4">
                                {testimonial.avatar ? (
                                    <img src={testimonial.avatar} alt={testimonial.client_name} className="w-12 h-12 rounded-full object-cover mr-4" />
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4 text-indigo-600 font-bold text-xl">
                                        {testimonial.client_name.charAt(0)}
                                    </div>
                                )}
                                <div>
                                    <h4 className="font-bold text-lg text-gray-800">{testimonial.client_name}</h4>
                                    {testimonial.city && <p className="text-sm text-gray-500">{testimonial.city}</p>}
                                </div>
                            </div>
                            <div className="flex mb-4 text-yellow-500">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current' : 'text-gray-300'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-600 italic">"{testimonial.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

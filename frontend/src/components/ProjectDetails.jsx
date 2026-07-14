import React, { useState } from 'react';
import CostCalculator from './CostCalculator';
import api from '../api';

const ProjectDetails = ({ project, onClose }) => {
    const [totalPrice, setTotalPrice] = useState(project ? project.price : 0);
    const [showCalculator, setShowCalculator] = useState(false);

    // Lead capture state
    const [showLeadForm, setShowLeadForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    if (!project) return null;

    const handleLeadSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('contact/', {
                ...formData,
                interest: project.id,
                message: `${formData.message}\n\nInterest in ${project.title}. Estimated Budget: $${totalPrice.toLocaleString()}.`
            });
            setSubmitted(true);
        } catch (error) {
            console.error(error);
            alert("Failed to submit request.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up flex flex-col md:flex-row">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 focus:outline-none z-10 bg-white rounded-full p-2 shadow"
                >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Left: Image & Key Specs */}
                <div className="w-full md:w-1/2 relative">
                    {project.image ? (
                        <img src={project.image} alt={project.title} className="w-full h-64 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none" />
                    ) : (
                        <div className="w-full h-64 md:h-full bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                    )}
                </div>

                {/* Right: Content */}
                <div className="w-full md:w-1/2 p-8 overflow-y-auto">
                    <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mb-2">{project.category_name || project.project_type}</div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h2>
                    <p className="text-gray-600 mb-6">{project.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6 border-b border-gray-200 pb-6">
                        <div>
                            <h4 className="font-bold text-gray-700">Area</h4>
                            <p className="text-gray-600">{project.area} m²</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">Layout</h4>
                            <p className="text-gray-600">{project.bedrooms} Bedrooms, {project.floors} Floors</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">Timeline</h4>
                            <p className="text-gray-600">{project.construction_timeline || 'N/A'}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700">Base Price</h4>
                            <p className="text-gray-600 font-semibold">${parseFloat(project.base_price || project.price).toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="mb-6">
                        <button
                            onClick={() => setShowCalculator(!showCalculator)}
                            className="text-indigo-600 font-semibold hover:underline flex items-center"
                        >
                            {showCalculator ? "Hide Calculator" : "Customize & Calculate Cost"}
                        </button>

                        {showCalculator && (
                            <CostCalculator
                                projectBasePrice={project.base_price || project.price}
                                projectArea={project.area}
                                onTotalChange={setTotalPrice}
                            />
                        )}
                    </div>

                    <div className="mt-8">
                        {!showLeadForm ? (
                            <button
                                onClick={() => setShowLeadForm(true)}
                                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded hover:bg-indigo-700 transition duration-300"
                            >
                                Request Consultation for ${totalPrice.toLocaleString()}
                            </button>
                        ) : (
                            submitted ? (
                                <div className="bg-green-100 text-green-700 p-4 rounded text-center">
                                    Feature request submitted! We will contact you soon.
                                </div>
                            ) : (
                                <form onSubmit={handleLeadSubmit} className="bg-gray-50 p-4 rounded border border-gray-200">
                                    <h4 className="font-bold mb-3">Contact Details</h4>
                                    <input
                                        type="text" placeholder="Name" required
                                        className="w-full mb-3 p-2 border rounded"
                                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    <input
                                        type="tel" placeholder="Phone" required
                                        className="w-full mb-3 p-2 border rounded"
                                        value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    <textarea
                                        placeholder="Additional comments..."
                                        className="w-full mb-3 p-2 border rounded h-20"
                                        value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                    <div className="flex gap-2">
                                        <button type="button" onClick={() => setShowLeadForm(false)} className="w-1/2 p-2 text-gray-600 hover:bg-gray-200 rounded">Cancel</button>
                                        <button type="submit" disabled={submitting} className="w-1/2 bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">
                                            {submitting ? 'Sending...' : 'Submit Request'}
                                        </button>
                                    </div>
                                </form>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;

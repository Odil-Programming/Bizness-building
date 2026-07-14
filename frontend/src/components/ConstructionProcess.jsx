import React, { useEffect, useState } from 'react';
import { getConstructionSteps } from '../api';

const ConstructionProcess = () => {
    const [steps, setSteps] = useState([]);

    useEffect(() => {
        getConstructionSteps()
            .then(data => {
                setSteps(data);
            })
            .catch(error => console.error("Error fetching construction steps:", error));
    }, []);

    if (steps.length === 0) return null;

    return (
        <section className="py-16 bg-white" id="process">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Process of Construction</h2>
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-200"></div>

                    {steps.map((step, index) => (
                        <div key={step.id} className={`flex flex-col md:flex-row items-center mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="w-full md:w-5/12 p-6">
                                <div className="bg-gray-50 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                                    {step.image && (
                                        <img src={step.image} alt={step.title} className="w-full h-48 object-cover rounded-md mb-4" />
                                    )}
                                    <h3 className="text-xl font-bold mb-2 text-indigo-600">{step.order}. {step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                            </div>
                            
                            <div className="w-8 h-8 bg-indigo-600 rounded-full border-4 border-white z-10 flex items-center justify-center shadow">
                                <span className="text-white text-xs font-bold">{step.order}</span>
                            </div>

                            <div className="w-full md:w-5/12 p-6"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ConstructionProcess;

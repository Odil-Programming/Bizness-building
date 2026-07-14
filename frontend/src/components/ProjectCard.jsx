import React from 'react';
import { Bed, Ruler, LayoutTemplate, ArrowRight } from 'lucide-react';

const ProjectCard = ({ project, onInterest }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            <div className="h-48 overflow-hidden bg-gray-200 relative">
                {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <LayoutTemplate className="w-12 h-12" />
                    </div>
                )}
                <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded">
                    {project.category_name}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{project.title}</h3>
                <p className="text-secondary font-bold text-lg mb-4">{Number(project.price).toLocaleString()} $</p>

                <div className="flex justify-between text-gray-600 text-sm mb-6">
                    <div className="flex items-center">
                        <Ruler className="w-4 h-4 mr-1" />
                        <span>{project.area} m²</span>
                    </div>
                    <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1" />
                        <span>{project.bedrooms} Beds</span>
                    </div>
                </div>

                <button
                    onClick={() => onInterest(project)}
                    className="w-full flex items-center justify-center border border-primary text-primary py-2 rounded hover:bg-primary hover:text-white transition"
                >
                    I'm Interested <ArrowRight className="w-4 h-4 ml-2" />
                </button>
            </div>
        </div>
    );
};

export default ProjectCard;

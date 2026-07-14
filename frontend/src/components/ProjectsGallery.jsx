import React, { useEffect, useState } from 'react';
import { getProjects } from '../api';
import ProjectDetails from './ProjectDetails';

const ProjectsGallery = () => {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        getProjects()
            .then(data => setProjects(data))
            .catch(error => console.error("Error fetching projects:", error));
    }, []);

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category_name === filter || p.project_type === filter);

    const categories = ['all', ...new Set(projects.map(p => p.category_name).filter(Boolean))];

    return (
        <section className="py-16 bg-white" id="projects">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Realized Projects</h2>

                {/* Filter Controls */}
                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-full capitalize transition-colors duration-300 ${filter === cat ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            onClick={() => setSelectedProject(project)}
                            className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                        >
                            <div className="relative overflow-hidden h-64">
                                {project.image ? (
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                        <span className="text-gray-400">No Image</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <span className="text-white font-bold border-2 border-white px-4 py-2 rounded">View Details</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <span className="text-indigo-600 text-sm font-semibold uppercase tracking-wider">{project.category_name}</span>
                                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">{project.title}</h3>
                                <div className="flex justify-between text-gray-600 text-sm">
                                    <span>{project.area} m²</span>
                                    <span>{project.bedrooms} Beds</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {selectedProject && (
                    <ProjectDetails
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </div>
        </section>
    );
};

export default ProjectsGallery;

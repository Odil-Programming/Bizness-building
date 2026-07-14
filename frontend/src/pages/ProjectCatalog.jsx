import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectDetails from '../components/ProjectDetails';
import { getProjects, getStyles, getMaterialCategories } from '../api';

const ProjectCatalog = () => {
    const [projects, setProjects] = useState([]);
    const [styles, setStyles] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filters
    const [minArea, setMinArea] = useState('');
    const [maxArea, setMaxArea] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [selectedStyle, setSelectedStyle] = useState('');
    const [floors, setFloors] = useState('');

    const [selectedProject, setSelectedProject] = useState(null);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const params = {};
            if (minArea) params.area__gte = minArea;
            if (maxArea) params.area__lte = maxArea;
            if (minPrice) params.price__gte = minPrice;
            if (maxPrice) params.price__lte = maxPrice;
            if (selectedStyle) params.style = selectedStyle;
            if (floors) params.floors = floors;

            const data = await getProjects(params);
            setProjects(data);
        } catch (error) {
            console.error("Error fetching projects:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const init = async () => {
            try {
                const stylesData = await getStyles();
                setStyles(stylesData);
                await fetchProjects();
            } catch (e) {
                console.error(e);
            }
        };
        init();
    }, []);

    // Debounce or Manual Apply? Manual "Apply Filters" is often better for complex forms. 
    // Or useEffect on filter changes. Let's do simple useEffect for now, maybe with a button if it feels slow.
    // For now, let's just add an "Apply Filters" button.

    const handleApplyFilters = () => {
        fetchProjects();
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow bg-gray-50">
                <div className="bg-primary text-white py-12 mb-8">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl font-bold">Project Catalog</h1>
                        <p className="mt-2 text-lg opacity-80">Find the house of your dreams</p>
                    </div>
                </div>

                <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 pb-12">
                    {/* Sidebar Filters */}
                    <div className="w-full md:w-1/4">
                        <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
                            <h3 className="text-xl font-bold mb-4 border-b pb-2">Filters</h3>

                            {/* Area */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold mb-2">Area (m²)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number" placeholder="Min"
                                        className="w-full p-2 border rounded"
                                        value={minArea} onChange={e => setMinArea(e.target.value)}
                                    />
                                    <input
                                        type="number" placeholder="Max"
                                        className="w-full p-2 border rounded"
                                        value={maxArea} onChange={e => setMaxArea(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold mb-2">Budget ($)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number" placeholder="Min"
                                        className="w-full p-2 border rounded"
                                        value={minPrice} onChange={e => setMinPrice(e.target.value)}
                                    />
                                    <input
                                        type="number" placeholder="Max"
                                        className="w-full p-2 border rounded"
                                        value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Floors */}
                            <div className="mb-4">
                                <label className="block text-sm font-semibold mb-2">Floors</label>
                                <select
                                    className="w-full p-2 border rounded"
                                    value={floors} onChange={e => setFloors(e.target.value)}
                                >
                                    <option value="">Any</option>
                                    <option value="1">1 Story</option>
                                    <option value="2">2 Stories</option>
                                    <option value="3">3 Stories</option>
                                </select>
                            </div>

                            {/* Style */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold mb-2">Architectural Style</label>
                                <select
                                    className="w-full p-2 border rounded"
                                    value={selectedStyle} onChange={e => setSelectedStyle(e.target.value)}
                                >
                                    <option value="">Any Style</option>
                                    {styles.map(s => (
                                        <option key={s.id} value={s.id}>{s.name}</option>
                                    ))}
                                </select>
                            </div>

                            <button
                                onClick={handleApplyFilters}
                                className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700 transition"
                            >
                                Apply Filters
                            </button>
                            <button
                                onClick={() => {
                                    setMinArea(''); setMaxArea(''); setMinPrice(''); setMaxPrice(''); setSelectedStyle(''); setFloors('');
                                    setTimeout(fetchProjects, 10);
                                }}
                                className="w-full mt-2 text-gray-500 text-sm hover:text-gray-800"
                            >
                                Reset Filters
                            </button>
                        </div>
                    </div>

                    {/* Results Grid */}
                    <div className="w-full md:w-3/4">
                        {loading ? (
                            <div className="text-center py-10">Loading projects...</div>
                        ) : projects.length === 0 ? (
                            <div className="text-center py-10 text-gray-500">No projects found matching your criteria.</div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {projects.map((project) => (
                                    <div
                                        key={project.id}
                                        onClick={() => setSelectedProject(project)}
                                        className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                                    >
                                        <div className="relative overflow-hidden h-48">
                                            {project.image ? (
                                                <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                    <span className="text-gray-400">No Image</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 flex-grow">
                                            <span className="text-indigo-600 text-xs font-semibold uppercase tracking-wider">{project.category_name}</span>
                                            <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2">{project.title}</h3>
                                            <div className="flex justify-between items-center text-gray-600 text-sm mt-auto">
                                                <span>{project.area} m²</span>
                                                <span className="font-bold text-green-600">${parseFloat(project.price).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />

            {selectedProject && (
                <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />
            )}
        </div>
    );
};

export default ProjectCatalog;

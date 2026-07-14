 import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

export const getProjects = async (params = {}) => {
    const response = await api.get('projects/', { params });
    return response.data;
};

export const getCategories = async () => {
    const response = await api.get('categories/');
    return response.data;
};

export const getTestimonials = async () => {
    const response = await api.get('testimonials/');
    return response.data;
};

export const getConstructionSteps = async () => {
    const response = await api.get('construction-steps/');
    return response.data;
};

export const getServices = async () => {
    const response = await api.get('services/');
    return response.data;
};

export const getTeam = async () => {
    const response = await api.get('team/');
    return response.data;
};

export const getStyles = async () => {
    const response = await api.get('styles/');
    return response.data;
};

export const getMaterials = async () => {
    const response = await api.get('materials/');
    return response.data;
};

export const getMaterialCategories = async () => {
    const response = await api.get('material-categories/');
    return response.data;
};

export default api;

import React, { useState, useEffect } from 'react';
import { getMaterials, getMaterialCategories } from '../api';

const CostCalculator = ({ projectBasePrice, projectArea, onTotalChange }) => {
    const [categories, setCategories] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [selections, setSelections] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [cats, mats] = await Promise.all([getMaterialCategories(), getMaterials()]);
                setCategories(cats);
                setMaterials(mats);

                // Set default selections (cheapest option for each category)
                const defaults = {};
                cats.forEach(cat => {
                    const catMaterials = mats.filter(m => m.category.id === cat.id);
                    if (catMaterials.length > 0) {
                        // Sort by price and pick first
                        catMaterials.sort((a, b) => parseFloat(a.price_per_unit) - parseFloat(b.price_per_unit));
                        defaults[cat.id] = catMaterials[0];
                    }
                });
                setSelections(defaults);
            } catch (error) {
                console.error("Error fetching calculator data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSelectionChange = (categoryId, materialId) => {
        const material = materials.find(m => m.id === parseInt(materialId));
        setSelections(prev => ({
            ...prev,
            [categoryId]: material
        }));
    };

    const calculateTotal = () => {
        let materialCost = 0;
        Object.values(selections).forEach(mat => {
            if (mat) {
                // Assuming price is per sqm of project area for simplicity, 
                // or fixed unit. This is a simplification. 
                // In reality, roof area != floor area, etc. 
                // But generally "price per sqm of house" is a common approximation in such calculators.
                // Or we treat the material unit price as "price per sqm of the house" for that material type.
                materialCost += parseFloat(mat.price_per_unit) * projectArea;
            }
        });
        return parseFloat(projectBasePrice) + materialCost;
    };

    const total = calculateTotal();

    useEffect(() => {
        if (onTotalChange) {
            onTotalChange(total);
        }
    }, [total, onTotalChange]);

    if (loading) return <div>Loading calculator...</div>;

    return (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Construction Cost Calculator</h3>
            <div className="space-y-4">
                {categories.map(cat => (
                    <div key={cat.id}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{cat.name}</label>
                        <select
                            className="w-full p-2 border border-gray-300 rounded-md"
                            onChange={(e) => handleSelectionChange(cat.id, e.target.value)}
                            value={selections[cat.id]?.id || ''}
                        >
                            {materials.filter(m => m.category.id === cat.id).map(mat => (
                                <option key={mat.id} value={mat.id}>
                                    {mat.name} (+${(parseFloat(mat.price_per_unit) * projectArea).toLocaleString()})
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-500 mt-1">{selections[cat.id]?.description}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-300">
                <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-700">Estimated Total:</span>
                    <span className="text-2xl font-bold text-indigo-600">${total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-right">
                    *Approximate cost including selected materials and base project price.
                </p>
            </div>
        </div>
    );
};

export default CostCalculator;

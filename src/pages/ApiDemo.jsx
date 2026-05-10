import { useState, useEffect } from "react";
import Layout from "../components/Layout.jsx";

function ApiDemo() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Using a free nutrition/food API
    const API_URL = "https://api.edamam.com/api/food-database/v2/parser?app_id=YOUR_APP_ID&app_key=YOUR_APP_KEY&ingr=dry%20fruits";

    // For testing without API key, use a mock API or public API without key
    const MOCK_API_URL = "https://jsonplaceholder.typicode.com/users"; // Free public API

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Using a free public API that doesn't require a key
                const response = await fetch("https://api.publicapis.org/entries?category=food");
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                setData(result.entries.slice(0, 10)); // Get first 10 food APIs
                setError(null);
            } catch (err) {
                setError(err.message);
                // Fallback mock data for demo
                setData([
                    { API: "Food Facts API", Description: "Nutrition information", Category: "Food" },
                    { API: "Recipe Search", Description: "Find recipes with ingredients", Category: "Food" },
                    { API: "Nutrition Analysis", Description: "Analyze food nutrition", Category: "Food" },
                    { API: "Calorie Counter", Description: "Track calories", Category: "Food" },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary text-center mb-2">API Integration Demo</h2>
                <p className="text-center text-muted mb-5">
                    This page demonstrates API integration using public food/nutrition APIs
                </p>

                <div className="card shadow-sm border-0 mb-4">
                    <div className="card-body">
                        <h5 className="card-title fw-bold">📡 API Information</h5>
                        <p className="card-text">
                            This page fetches data from public APIs related to food and nutrition.
                            The data shown below is retrieved in real-time from a free public API service.
                        </p>
                        <div className="alert alert-info">
                            <strong>API Used:</strong> Public APIs Directory (publicapis.io)
                            <br />
                            <strong>Endpoint:</strong> /entries?category=food
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3">Fetching API data...</p>
                    </div>
                ) : error ? (
                    <div className="alert alert-warning">
                        <strong>Note:</strong> Using fallback data for demonstration. {error}
                    </div>
                ) : null}

                <div className="row g-4">
                    {data && data.map((item, index) => (
                        <div key={index} className="col-lg-6">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body">
                                    <h5 className="card-title fw-bold text-primary">
                                        {item.API || "Food API"}
                                    </h5>
                                    <h6 className="card-subtitle mb-2 text-muted">
                                        Category: {item.Category || "Food & Nutrition"}
                                    </h6>
                                    <p className="card-text">
                                        {item.Description || "Nutrition and food-related data API"}
                                    </p>
                                    {item.Link && (
                                        <a 
                                            href={item.Link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="btn btn-sm btn-outline-primary"
                                        >
                                            Visit API
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-5">
                    <div className="alert alert-success">
                        <h5 className="alert-heading">💡 How This Works</h5>
                        <ul className="mb-0">
                            <li>Uses <code>fetch()</code> to call external API</li>
                            <li>Uses <code>useState</code> to manage data state</li>
                            <li>Uses <code>useEffect</code> to fetch on component mount</li>
                            <li>Handles loading and error states</li>
                            <li>Displays dynamic content from API response</li>
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default ApiDemo;
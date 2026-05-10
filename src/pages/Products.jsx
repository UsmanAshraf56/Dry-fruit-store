import Layout from "../components/Layout.jsx";


function Products() {
    const products = [
        {
            id: 1,
            name: "Almonds",
            price: "$12.99/lb",
            description: "Rich in vitamin E and antioxidants",
            benefits: "Heart health, brain function"
        },
        {
            id: 2,
            name: "Cashews",
            price: "$14.99/lb",
            description: "Good source of healthy fats and minerals",
            benefits: "Bone health, weight management"
        },
        {
            id: 3,
            name: "Walnuts",
            price: "$13.99/lb",
            description: "High in omega-3 fatty acids",
            benefits: "Brain health, anti-inflammatory"
        },
        {
            id: 4,
            name: "Pistachios",
            price: "$15.99/lb",
            description: "Packed with protein and fiber",
            benefits: "Eye health, digestion"
        },
        {
            id: 5,
            name: "Raisins",
            price: "$8.99/lb",
            description: "Natural source of energy and iron",
            benefits: "Energy boost, digestive health"
        },
        {
            id: 6,
            name: "Dates",
            price: "$9.99/lb",
            description: "Sweet and nutritious",
            benefits: "Natural energy, bone health"
        }
    ];

    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary text-center mb-2">Our Products</h2>
                <p className="text-center text-muted mb-5 lead">
                    Almonds, Cashews, Walnuts and more - all premium quality!
                </p>

                <div className="row g-4">
                    {products.map((product) => (
                        <div key={product.id} className="col-lg-4 col-md-6">
                            <div className="card h-100 shadow-sm border-0 hover-shadow">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <h5 className="card-title fw-bold mb-0">{product.name}</h5>
                                        <span className="badge bg-primary">{product.price}</span>
                                    </div>
                                    <p className="card-text text-muted mb-2">{product.description}</p>
                                    <p className="card-text small">
                                        <strong>Benefits:</strong> {product.benefits}
                                    </p>
                                    <button className="btn btn-outline-primary w-100 mt-3">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    )
}
export default Products

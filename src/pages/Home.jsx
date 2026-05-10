import Layout from "../components/Layout.jsx";


function Home() {
    return (
        <Layout>
            <main className="home-page">
                {/* Hero Section with Background Image */}
                <div
                    className="hero-section position-relative"
                    style={{
                        backgroundImage: 'url(/images/hero.webp)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        minHeight: '500px',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    {/* Dark Overlay */}
                    <div
                        className="position-absolute top-0 start-0 w-100 h-100"
                        style={{
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            zIndex: 1
                        }}
                    ></div>

                    {/* Hero Content */}
                    <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
                        <div className="home-content text-center">
                            <h1 className="home-title display-3 fw-bold text-white mb-4">
                                Welcome to Dry Fruits Store
                            </h1>
                            <p className="home-description lead text-white mb-4">
                                Fresh and organic dry fruits for everyone.
                            </p>
                            <div className="d-flex gap-3 justify-content-center">
                                <a href="/products" className="btn btn-primary btn-lg">
                                    Shop Now
                                </a>
                                <a href="/about" className="btn btn-outline-light btn-lg">
                                    Learn More
                                </a>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="container py-5">

                    {/* Section Header */}
                    <div className="text-center mb-5">
                        <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                            About Our Store
                        </span>
                        <h2 className="display-5 fw-bold text-blue-800">
                            Premium Dry Fruits, Naturally
                        </h2>
                        <p className="text-muted mt-2">
                            Nourishing lives with purity, quality, and trust
                        </p>
                    </div>

                    <div className="row align-items-center g-5">

                        {/* Text Content */}
                        <div className="col-lg-6">
                            <p className="lead mb-4">
                                We provide high-quality dry fruits sourced from the finest farms around the world,
                                ensuring freshness and superior taste in every bite.
                            </p>

                            <p className="mb-3 text-muted">
                                Since our establishment, we have remained dedicated to delivering only the best.
                                Our products are carefully selected, hygienically processed, and securely packaged
                                to preserve their natural goodness.
                            </p>

                            {/* Highlight Box */}
                            <div className="p-4 rounded-4 bg-light border mb-4">
                                <p className="mb-0 fw-semibold text-blue-800">
                                    🌱 Quality is not a choice for us — it is a promise.
                                </p>
                            </div>

                            {/* Features List */}
                            <ul className="list-unstyled">
                                <li className="mb-2">✔ 100% Natural & Organic</li>
                                <li className="mb-2">✔ Sourced from Premium Farms</li>
                                <li className="mb-2">✔ Rigorous Quality Control</li>
                                <li className="mb-2">✔ Fresh & Nutrient-Rich</li>
                                <li className="mb-2">✔ Honest & Competitive Pricing</li>
                            </ul>
                        </div>

                        {/* Image */}
                        <div className="col-lg-6">
                            <div className="position-relative">
                                <img
                                    src="/images/about.webp"
                                    alt="Premium Dry Fruits"
                                    className="img-fluid rounded-4 shadow-lg about-img"
                                />
                                <span className="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-primary">
                                    100% Natural
                                </span>
                            </div>
                        </div>

                    </div>
                </div>


                {/* Features Section */}
                <div className="container py-5">

                    {/* Section Heading */}
                    <div className="text-center mb-5">
                        <h2 className="fw-bold text-blue-800">Why Choose Us</h2>
                        <p className="text-muted mt-2">
                            We bring you the finest quality dry fruits with trust and care
                        </p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card text-center border-0 shadow-sm h-100 hover-shadow">
                                <div className="card-body p-4">
                                    <div className="fs-1 mb-3">🌟</div>
                                    <h5 className="card-title fw-bold">Premium Quality</h5>
                                    <p className="card-text text-muted">
                                        Hand-picked organic dry fruits
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-center border-0 shadow-sm h-100 hover-shadow">
                                <div className="card-body p-4">
                                    <div className="fs-1 mb-3">🚚</div>
                                    <h5 className="card-title fw-bold">Fast Delivery</h5>
                                    <p className="card-text text-muted">
                                        Quick and reliable shipping
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card text-center border-0 shadow-sm h-100 hover-shadow">
                                <div className="card-body p-4">
                                    <div className="fs-1 mb-3">💯</div>
                                    <h5 className="card-title fw-bold">100% Natural</h5>
                                    <p className="card-text text-muted">
                                        No preservatives or additives
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


            </main>
        </Layout>
    );
}

export default Home;

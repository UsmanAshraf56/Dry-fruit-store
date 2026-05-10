import Layout from "../components/Layout.jsx";

function About() {
    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary mb-4">About Us</h2>
                <div className="row">
                    <div className="col-lg-8">
                        <p className="lead mb-4">
                            We provide high quality dry fruits sourced from the finest farms around the world.
                        </p>
                        <p className="mb-3">
                            Since our establishment, we have been committed to bringing you the freshest,
                            most nutritious dry fruits available. Our products are carefully selected,
                            processed, and packaged to maintain their natural goodness.
                        </p>
                        <p className="mb-4">
                            We believe in quality over quantity, and every product we offer goes through
                            rigorous quality checks to ensure you get only the best.
                        </p>

                        <h4 className="fw-bold mt-5 mb-3">Why Choose Us?</h4>
                        <ul className="list-unstyled">
                            <li className="mb-2">✅ 100% Natural and Organic</li>
                            <li className="mb-2">✅ Sourced from Premium Farms</li>
                            <li className="mb-2">✅ Rigorous Quality Control</li>
                            <li className="mb-2">✅ Fresh and Nutritious</li>
                            <li className="mb-2">✅ Competitive Prices</li>
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    )
}
export default About

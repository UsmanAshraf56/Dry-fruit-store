import { useState } from "react";
import Layout from "../components/Layout.jsx";


function Registration() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Registration form submitted:", formData);
        alert("Account created successfully! Welcome to Dry Fruits Store.");
        setFormData({ name: "", email: "", password: "" });
    };

    return (
        <Layout>
            <main className="registration-page py-5">
                <section className="registration-container container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6 col-md-8">
                            <div className="registration-header text-center mb-4">
                                <h1 className="display-6 fw-bold text-primary">Create Your Account</h1>
                                <p className="text-muted">Join our community for exclusive offers</p>
                            </div>

                            <div className="registration-card card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <form onSubmit={handleSubmit} className="registration-form">
                                        <div className="mb-3">
                                            <label htmlFor="name" className="form-label fw-semibold">
                                                Full Name
                                            </label>
                                            <input
                                                id="name"
                                                name="name"
                                                className="form-control form-control-lg"
                                                type="text"
                                                placeholder="Enter your full name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label fw-semibold">
                                                Email Address
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                className="form-control form-control-lg"
                                                type="email"
                                                placeholder="Enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label htmlFor="password" className="form-label fw-semibold">
                                                Password
                                            </label>
                                            <input
                                                id="password"
                                                name="password"
                                                className="form-control form-control-lg"
                                                type="password"
                                                placeholder="Create a strong password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                minLength="6"
                                            />
                                            <small className="form-text text-muted">
                                                Must be at least 6 characters long
                                            </small>
                                        </div>

                                        <div className="d-grid">
                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg fw-semibold"
                                            >
                                                Create Account
                                            </button>
                                        </div>

                                        <div className="text-center mt-3">
                                            <p className="text-muted mb-0">
                                                Already have an account?{" "}
                                                <a href="/login" className="text-decoration-none">
                                                    Sign in here
                                                </a>
                                            </p>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}

export default Registration;

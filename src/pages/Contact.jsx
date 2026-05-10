import { useState } from "react";
import Layout from "../components/Layout.jsx";


function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Contact form submitted:", formData);
        alert("Thank you for contacting us! We'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary text-center mb-2">Contact Us</h2>
                <p className="text-center text-muted mb-5">
                    We'd love to hear from you. Send us a message!
                </p>

                <div className="row">
                    <div className="col-lg-8 mx-auto">
                        <div className="card shadow-sm border-0">
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-4">
                                        <label htmlFor="name" className="form-label fw-semibold">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="email" className="form-label fw-semibold">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control form-control-lg"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="subject" className="form-label fw-semibold">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control form-control-lg"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="What is this about?"
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="message" className="form-label fw-semibold">
                                            Message
                                        </label>
                                        <textarea
                                            className="form-control form-control-lg"
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="5"
                                            placeholder="Type your message here..."
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary btn-lg fw-semibold">
                                            Send Message
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="mt-5 text-center">
                            <h5 className="fw-bold mb-3">Other Ways to Reach Us</h5>
                            <div className="row g-3">
                                <div className="col-md-4">
                                    <div className="p-3">
                                        <div className="fs-3 mb-2">📧</div>
                                        <p className="mb-0 small">info@dryfruits.com</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="p-3">
                                        <div className="fs-3 mb-2">📞</div>
                                        <p className="mb-0 small">+1 234 567 8900</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="p-3">
                                        <div className="fs-3 mb-2">📍</div>
                                        <p className="mb-0 small">123 Market Street</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Contact;

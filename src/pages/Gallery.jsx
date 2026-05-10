import Layout from "../components/Layout.jsx";


function Gallery() {
    const galleryImages = [
        { id: 1, title: "Premium Almonds", image: "/images/almonds.jpeg" },
        { id: 2, title: "Organic Cashews", image: "/images/cashews.jpeg" },
        { id: 3, title: "Fresh Walnuts", image: "/images/walnut.jpeg" },
        { id: 4, title: "Roasted Pistachios", image: "/images/pistachio.jpeg" },
        { id: 5, title: "Sweet Dates", image: "/images/dates.jpeg" },
        { id: 6, title: "Golden Raisins", image: "/images/goldenrasin.jpeg" },
        { id: 7, title: "Mixed Nuts", image: "/images/mixed.jpeg" },
        { id: 8, title: "Dried Figs", image: "/images/figs.webp" },
        { id: 9, title: "Dried Apricots", image: "/images/apricots.webp" }
    ];

    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary text-center mb-2">Gallery</h2>
                <p className="text-center text-muted mb-5">
                    Explore our collection of premium dry fruits
                </p>

                <div className="row g-4">
                    {galleryImages.map((item) => (
                        <div key={item.id} className="col-lg-4 col-md-6">
                            <div className="card border-0 shadow-sm h-100 hover-shadow">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="card-img-top"
                                    style={{ height: '250px', objectFit: 'cover' }}
                                />
                                <div className="card-body text-center">
                                    <h5 className="card-title fw-bold">{item.title}</h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    )
}

export default Gallery

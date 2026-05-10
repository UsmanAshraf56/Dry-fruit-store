function Footer() {
    return (
        <footer className="bg-blue-800 text-white mt-5">
            <div className="container py-4">
                <div className="row">
                    <div className="col-md-6 mb-3 mb-md-0">
                        <h5 className="fw-bold text-blue-800">Dry Fruits Store</h5>
                        <p className="mb-2">Your trusted source for premium quality dry fruits</p>
                        <p className="small mb-0">100% Natural • Organic • Fresh</p>
                    </div>
                    <div className="col-md-3 mb-3 mb-md-0">
                        <h6 className="fw-bold mb-3">Contact</h6>
                        <p className="mb-1 small">📧 info@dryfruits.com</p>
                        <p className="mb-1 small">📞 +1 234 567 8900</p>
                        <p className="mb-0 small">📍 123 Market Street</p>
                    </div>
                    <div className="col-md-3">
                        <h6 className="fw-bold mb-3">Follow Us</h6>
                        <p className="mb-1 small">🔵 Facebook</p>
                        <p className="mb-1 small">📷 Instagram</p>
                        <p className="mb-0 small">🐦 Twitter</p>
                    </div>
                </div>
                <hr className="my-3 bg-blue-800" />
                <div className="text-center">
                    <p className="mb-0 small text-white ">
                        &copy; {new Date().getFullYear()} Dry Fruits Store. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

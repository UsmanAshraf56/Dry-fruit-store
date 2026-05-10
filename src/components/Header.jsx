function Header() {
    return (
        <header className="bg-gray-200 text-gray-900 py-4">
            <div className="container">
                <div className="d-flex align-items-center justify-content-center gap-3">
                    <img
                        src="/images/logo.avif"
                        alt="Dry Fruits Store Logo"
                        style={{ height: '80px', width: 'auto' }}
                    />
                    <h1 className="display-4 fw-bold mb-0">Dry Fruits Store</h1>
                </div>
            </div>
        </header>
    );
}

export default Header;

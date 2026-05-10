import Layout from "../components/Layout.jsx";


function Offers() {
    const offers = [
        {
            id: 1,
            title: "Bulk Purchase Discount",
            discount: "20% OFF",
            description: "Get 20% off on orders above 100kg",
            validUntil: "End of Month"
        },
        {
            id: 2,
            title: "Seasonal Special",
            discount: "15% OFF",
            description: "Special discount on almonds and cashews",
            validUntil: "Limited Time"
        },
        {
            id: 3,
            title: "First Order Bonus",
            discount: "10% OFF",
            description: "New customers get 10% off their first order",
            validUntil: "Always Available"
        }
    ];

    return (
        <Layout>
            <div className="container py-5">
                <h2 className="display-5 fw-bold text-primary text-center mb-2">Special Offers</h2>
                <p className="text-center text-muted mb-5">
                    Get discounts on bulk purchases and seasonal offers.
                </p>

                <div className="row g-4">
                    {offers.map((offer) => (
                        <div key={offer.id} className="col-md-6 col-lg-4">
                            <div className="card border-0 shadow h-100">
                                <div className="card-body p-4 text-center">
                                    <div className="display-4 text-success fw-bold mb-3">
                                        {offer.discount}
                                    </div>
                                    <h5 className="card-title fw-bold mb-3">{offer.title}</h5>
                                    <p className="card-text mb-3">{offer.description}</p>
                                    <p className="small text-muted mb-3">
                                        <i>Valid until: {offer.validUntil}</i>
                                    </p>
                                    <button className="btn btn-success w-100">
                                        Claim Offer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="alert alert-info mt-5 text-center">
                    <h5 className="alert-heading">💡 Pro Tip!</h5>
                    <p className="mb-0">
                        Combine multiple offers for maximum savings on your favorite dry fruits!
                    </p>
                </div>
            </div>
        </Layout>
    )
}

export default Offers

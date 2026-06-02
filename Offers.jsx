import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import { Link } from "react-router-dom";

export const Offers = () => {
    const [offers, setOffers] = useState([]);

    useEffect(() => {
        const unsub = onSnapshot(collection(db, "offers"), (snapshot) => {
            const allData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            
            const activeOffers = allData
                .filter((offer) => offer.status === "active")
                .sort((a, b) => {
                    if (!a.createdAt || !b.createdAt) return 0;
                    return b.createdAt.seconds - a.createdAt.seconds;
                });
            
            setOffers(activeOffers);
        });

        return () => unsub();
    }, []);

    return (
        <>
            <section className="banner-area text-center">
                <div className="container">
                    <h1><i>Special Offers</i></h1>
                    <p className="pt-2"><i>Grab the best deals on your favorite meals</i></p>
                </div>
            </section>

            <section className="blog-area section-padding">
                <div className="container">
                    {offers.length === 0 ? (
                        <div className="text-center text-muted">
                            <h4>No offers available right now</h4>
                            <p>Check back soon for exciting deals!</p>
                        </div>
                    ) : (
                        <div className="row">
                            {offers.map((offer) => (
                                <div className="col-lg-4 col-md-6 mb-4" key={offer.id}>
                                    <div className="card shadow-lg h-100 border-0">
                                        <div className="card-body text-center p-4">
                                            <h3 className="text-warning font-weight-bold">
                                                {offer.discountType === "percentage"
                                                    ? `${offer.discountValue}% OFF`
                                                    : `$${offer.discountValue} OFF`}
                                            </h3>
                                            <h5 className="card-title mt-2">{offer.title}</h5>
                                            <p className="card-text text-muted">{offer.description}</p>
                                            <div className="my-3">
                                                <span className="badge bg-dark px-3 py-2">
                                                    Code: <strong>{offer.code}</strong>
                                                </span>
                                            </div>
                                            {offer.minOrderValue > 0 && (
                                                <p className="small text-muted mb-1">
                                                    Min. order: ${offer.minOrderValue}
                                                </p>
                                            )}
                                            <p className="small text-muted">
                                                Valid till: {offer.endDate}
                                            </p>
                                            <Link to="/viewcategory" className="btn btn-warning mt-2">
                                                Order Now
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

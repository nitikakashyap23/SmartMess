import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
// import { db } from "../../firebase";
import { useParams } from "react-router-dom";
import { db } from "../../../firebase";

export const AdminOrderDetails = () => {
    const { id } = useParams(); // orderId from URL
    const [orderItems, setOrderItems] = useState([]);

    useEffect(() => {
        const q = query(
            collection(db, "Orderdetails"),
            where("orderId", "==", id)
        );

        const unsub = onSnapshot(q, (snapshot) => {
            setOrderItems(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        });

        return () => unsub();
    }, [id]);

    return (
        <>
            <section className="banner-area banner-area2 text-center">
                <div className="container">
                    <h1>
                        <i>Order Details</i>
                    </h1>
                    <p className="pt-2">
                        <i>Check products inside your order</i>
                    </p>
                </div>
            </section>

            <section className="order-details-area section-padding">
                <div className="container">
                    {orderItems.length > 0 ? (
                        <div className="row justify-content-center">
                            {orderItems.map((item) => (
                                <div className="col-md-6 mb-4" key={item.id}>
                                    <div className="card shadow-lg rounded p-3 d-flex flex-row justify-content-around align-items-center">
                                        <img
                                            src={item.image}
                                            alt={item.productName}
                                            style={{
                                                height: "100px",
                                                width: "100px",
                                                objectFit: "cover",
                                            }}
                                            className="rounded me-3"
                                        />
                                        <div>
                                            <h5>{item.productName}</h5>
                                            <p className="mb-1 text-muted">Price: ₹{item.productPrice}</p>
                                            <p className="mb-1 text-muted">Quantity: {item.quantity}</p>
                                            <h6 className="fw-bold">
                                                Total: ₹{item.productPrice * item.quantity}
                                            </h6>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-muted">
                            <p>No items found for this order.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

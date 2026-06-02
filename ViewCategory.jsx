import React, { useEffect, useState } from "react";
import { collection, onSnapshot, updateDoc, deleteDoc, doc } from "firebase/firestore";
// import { db } from "../../../firebase";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { db } from "../../firebase";

export const ViewCategory = () => {
    const [categories, setCategories] = useState([]);

    // Fetch categories in realtime
    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, "categories"), (snapshot) => {
            const categoryData = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setCategories(categoryData);
        });

        return () => unsubscribe(); // cleanup listener
    }, []);

    // Toggle status
  

    return (
        <>
            <ToastContainer />
            <section className="banner-area banner-area2 contact-bg text-center">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h1>
                                <i>View Categories</i>
                            </h1>
                            <p className="pt-2">
                                <i>.</i>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="food-area section-padding">

            <div className="container mt-5">
                <div className="row">
                    {categories.length > 0 ? (
                        categories.map((cat) => (
                            <div className="col-md-4 col-sm-6 mb-4" key={cat.id}>
                                <Link to={"/viewmenuitem/"+cat.id}>
                                    <div className="single-food shadow-sm rounded">
                                        <div className="food-img">
                                            <img
                                                src={cat.CategoryImage}
                                                alt={cat.CategoryName}
                                                className="img-fluid rounded"
                                                style={{ height: "200px", objectFit: "cover", width: "100%" }}
                                            />
                                        </div>
                                        <div className="food-content p-3">
                                            <div className="text-center">
                                                <h5>{cat.CategoryName}</h5>

                                            </div>

                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted">No categories found</p>
                    )}
                </div>
            </div>
            </section>

        </>

    );
};

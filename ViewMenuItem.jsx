import React, { useEffect, useState } from "react";
import { collection, onSnapshot, updateDoc, deleteDoc, doc, addDoc, query, where, Timestamp, setDoc } from "firebase/firestore";
// import { db } from "../../../firebase";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase";

export const ViewMenuItem = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [cartdata, setcartdata] = useState([])
    const nav=useNavigate()
    const {id}=useParams()

    // Fetch menu items in realtime
    useEffect(() => {

        if(sessionStorage.getItem("isLogin")!="true"){
            toast.warning("Please Login first")
            setTimeout(() => {
                nav("/login")
            }, 1500);
        }

        onSnapshot(query(collection(db, "menuItems"), where("Category","==",id)), (snapshot) => {
            const data = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setMenuItems(data);
        });



        onSnapshot(query(collection(db, "cart"), where("userId", "==", sessionStorage.getItem("userId"))), (doc) => {
            setcartdata(
                doc.docs.map((el) => {
                    // console.log(el.data());
                    return { id: el.id, ...el.data() }

                })
            )
        })
    }, []);

    const addtocart = async(id, name, price,img)=>{

        let existdata = ""
        let preQuantity = 1
        cartdata.filter((el) => {
            if (el.id == id) {
                existdata = el.id
                preQuantity = el.quantity
            }
        })

        console.log(existdata);

        if (existdata == id) {
            const data = {
                quantity: preQuantity + 1

            }
            console.log(data);
            await updateDoc(doc(db, "cart", id), data).then(() => {
                toast.success("Item added")
            }).catch(() => {
                toast.error("Item Not added")

            })
        }
        else {
            const data = {
                productid: id,
                productName: name,
                productPrice: price,
                image: img,
                quantity: 1,
                userId: sessionStorage.getItem("userId"),
                status: true,
                createdAt: Timestamp.now()
            }
            console.log(data);
            await setDoc(doc(db, "cart", id), data).then(() => {
                toast.success("item added")
            }).catch(() => {
                toast.error("item Not added")

            })
        }
        
    
  }

    return (
        <>
            <ToastContainer />
            <section className="banner-area banner-area2 contact-bg text-center">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h1>
                                <i>Manage Menu Items</i>
                            </h1>
                            <p className="pt-2">
                                <i>View, update or delete menu items here.</i>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="food-area section-padding">
                <div className="container mt-5">
                    <div className="row">
                        {menuItems.length > 0 ? (
                            menuItems.map((item) => (
                                <div className="col-md-4 col-sm-6  mb-4" key={item.id}>
                                    <div className="single-food border rounded shadow-lg ">
                                        <div className="food-img">
                                            <img
                                                src={item.Image}
                                                alt={item.DishName}
                                                className="img-fluid"
                                                style={{ height: "220px", width: "100%", objectFit: "cover" }}
                                            />
                                        </div>
                                        <div className="food-content p-3">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <h5>{item.DishName}</h5>
                                                <span className="style-change">₹{item.Price}</span>
                                            </div>
                                            <p className="pt-2 text-muted" style={{ minHeight: "50px" }}>
                                                {item.Description || "No description available."}
                                            </p>

                                            <div className="d-flex justify-content-center">


                                                <button
                                                    onClick={()=>{
                                                        addtocart(item.id, item.DishName, item.Price ,item.Image)
                                                    }}
                                                    className="btn btn-primary text-white"
                                                >
                                                    Add To Cart
                                                </button>


                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12 text-center text-muted">
                                <p>No menu items found</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};

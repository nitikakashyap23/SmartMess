import React, { useEffect, useState } from "react";
import { collection, onSnapshot, updateDoc, deleteDoc, doc, query, where, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [TOTAL, setTOTAL] = useState(0)
    const nav = useNavigate()

    // 🔹 Fetch user's cart in real-time
    useEffect(() => {

        if(sessionStorage.getItem("isLogin")!="true"){
            toast.warning("Please Login First")
            setTimeout(() => {
                nav("/login")
                
            }, 1500);
        }
        const q = query(collection(db, "cart"), where("userId", "==", sessionStorage.getItem("userId")));
      onSnapshot(q, (snapshot) => {
            setCartItems(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))

          const total = snapshot.docs.reduce((acc, item) => {
              return acc + item.data().productPrice * item.data().quantity;
          }, 0);

          setTOTAL(total)
        });

       

  
    }, []);

    // 🔹 Increase quantity
    const increaseQuantity = async (item) => {
        const updatedData = { quantity: item.quantity + 1 };
        await updateDoc(doc(db, "cart", item.id), updatedData)
            .then(() => toast.success("Quantity increased"))
            .catch(() => toast.error("Error updating quantity"));
    };

    // 🔹 Decrease quantity
    const decreaseQuantity = async (item) => {
        if (item.quantity > 1) {
            const updatedData = { quantity: item.quantity - 1 };
            await updateDoc(doc(db, "cart", item.id), updatedData)
                .then(() => toast.success("Quantity decreased"))
                .catch(() => toast.error("Error updating quantity"));
        } else {
            // 🔹 If quantity is 1, remove item from cart
            await deleteDoc(doc(db, "cart", item.id))
                .then(() => toast.info("Item removed from cart"))
                .catch(() => toast.error("Error removing item"));
        }
    };

    const handlePayment = async (amt) => {
        const options = {
            key: "rzp_test_Q8bKRaQdmgftXW", // Replace with your Razorpay key
            amount: amt * 100, // Amount in paise (₹500 = 50000)
            currency: "INR",
            name: "Smart_mess",
            description: "Test Transaction",
            handler: async function (response) {
                
                console.log("This is response", response.
                    razorpay_payment_id);
                order(response.
                    razorpay_payment_id)

            },
            prefill: {
                name: "Nitika",
                email: "smartmess@gmail.com",
                contact: "9999999999",
            },
            notes: {
                address: "Test Address",
            },
            theme: {
                color: "#3399cc",
            },
        };


        const rzp = new window.Razorpay(options);
        rzp.open();


        return options
    };


    const order=(Orderid="Payment pending")=>{
        const orders={
            email: sessionStorage.getItem("email"),
            userId: sessionStorage.getItem("userId"),
            contact: sessionStorage.getItem("contact"),
            status:"Pending",
            orderId: Orderid,
            createdAt:Timestamp.now()
        }
        addDoc(collection(db, "Order"), orders).then((res)=>{
            console.log(res.id);

            cartItems.map((el)=>{
                let data = { ...el, orderId: res.id }
            deleteDoc(doc(db,"cart",el.id)).then(()=>{
                
                addDoc(collection(db, "Orderdetails"), data).then(() => {
                    toast.success(`${el.productName} added to Order`)
                }).catch(() => {

                    toast.error(`${el.productName} not added`)
                })
            }).catch(()=>{
                toast.error(`${el.productName} not Delete from cart`)
            })
        })
            
        }).catch(()=>{

        })
        
        
        
    }

    return (
        <>
            <ToastContainer />
            <section className="banner-area banner-area2 text-center">
                <div className="container">
                    <h1>
                        <i>My Cart</i>
                    </h1>
                    <p className="pt-2">
                        <i>Review your items before checkout</i>
                    </p>
                </div>
            </section>

            <section className="cart-area section-padding">
                <div className="container mt-5">
                    {cartItems.length > 0 ? (
                      <>
                            <div className="row justify-content-center">
                                {cartItems.map((item) => (
                                    <div className="col-md-6 mb-4" key={item.id}>
                                        <div className="card shadow-lg rounded p-3 d-flex flex-row justify-content-around align-items-center">
                                            <img
                                                src={item.image}
                                                alt={item.productName}
                                                style={{ height: "100px", width: "100px", objectFit: "cover" }}
                                                className="rounded me-3"
                                            />
                                            <div className="">
                                                <h5>{item.productName}</h5>
                                                <p className="mb-1 text-muted">Price: ₹{item.productPrice}</p>
                                                <p className="mb-1 text-muted">
                                                    Total: ₹{item.productPrice * item.quantity}

                                                </p>
                                                <div className="d-flex align-items-center">
                                                    <button
                                                        className="btn btn-sm btn-danger me-2"
                                                        onClick={() => decreaseQuantity(item)}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="px-3">{item.quantity}</span>
                                                    <button
                                                        className="btn btn-sm btn-success ms-2"
                                                        onClick={() => increaseQuantity(item)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                               
                            </div>
                            <div className="card shadow-lg rounded p-4 mt-4">
                                <h4>Cart Summary</h4>
                                <hr />
                                <p>Subtotal: <b>₹{TOTAL}</b></p>
                                <p>GST 18% : <b>₹{TOTAL/100*18}</b></p>
                                <h5>Grand Total:<b>{TOTAL / 100 * 18 + TOTAL} </b></h5>
                                <button onClick={()=>{
                                    handlePayment(TOTAL / 100 * 18 + TOTAL)
                                }} className="btn text-white btn-warning mt-3">Place Order(Online)</button>
                                <button onClick={()=>{
                                    order(TOTAL / 100 * 18 + TOTAL)
                                }} className="btn text-white btn-warning mt-3">Place Order(cash)</button>
                            </div>
                      </>
                    ) : (
                        <div className="text-center text-muted">
                            <p>Your cart is empty.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

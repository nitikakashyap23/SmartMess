// import React, { useEffect, useState } from "react";
// import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
// import { db } from "../../firebase";
// import { Link, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// export const ViewOrders = () => {
//     const [orders, setOrders] = useState([]);
//     const nav=useNavigate()

//     useEffect(() => {

//         if(sessionStorage.getItem("isLogin")!="true"){
//                     toast.warning("Please Login First")
//                     setTimeout(() => {
//                         nav("/login")
                        
//                     }, 1500);
//                 }
//         const q = query(
//             collection(db, "Order"),
//             where("userId", "==", sessionStorage.getItem("userId"))
//         );

//         const unsub = onSnapshot(q, (snapshot) => {
//             setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//         });

//         return () => unsub();
//     }, []);

//     return (
//         <>
//         <ToastContainer/>
//             <section className="banner-area banner-area2 text-center">
//                 <div className="container">
//                     <h1>
//                         <i>My Orders</i>
//                     </h1>
//                     <p className="pt-2">
//                         <i>Track your placed orders</i>
//                     </p>
//                 </div>
//             </section>

//             <section className="order-area section-padding">
//                 <div className="container ">
//                     {orders.length > 0 ? (
//                         <div className="row justify-content-center">
//                             {orders.map((order, index) => (
//                                 <div className="col-md-7 mb-4" key={order.id}>
//                                     <div className="card shadow-lg rounded p-3">
//                                         <h5>
//                                             <span className="">{index + 1}. </span>
//                                             Order ID: {order.id}
//                                         </h5>
//                                         <p className="mb-1">Status: <b>{order.status}</b></p>
//                                         <p className="mb-1">
//                                             Date:{" "}
//                                             {order.createdAt?.toDate().toLocaleString()}
//                                         </p>
//                                         <p className="mb-1">Email: {order.email}</p>
//                                         <Link
//                                             to={`/orderDetails/${order.id}`}
//                                             className="btn btn-sm btn-warning mt-2"
//                                         >
//                                             View Details
//                                         </Link>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : (
//                         <div className="text-center text-muted">
//                             <p>No orders found.</p>
//                         </div>
//                     )}
//                 </div>
//             </section>
//         </>
//     );
// };









// import React, { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
//   orderBy,
//   doc,
//   updateDoc
// } from "firebase/firestore";
// import { db } from "../../firebase";
// import { Link, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// export const ViewOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [rating, setRating] = useState(0);
//   const [feedback, setFeedback] = useState("");

//   const prevOrdersRef = useRef([]);
//   const nav = useNavigate();

//   useEffect(() => {
//     if (sessionStorage.getItem("isLogin") !== "true") {
//       toast.warning("Please Login First");
//       setTimeout(() => nav("/login"), 1500);
//       return;
//     }

//     const q = query(
//       collection(db, "Order"),
//       where("userId", "==", sessionStorage.getItem("userId")),
//       orderBy("createdAt", "desc")
//     );

//     const unsub = onSnapshot(q, (snapshot) => {
//       const newOrders = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       newOrders.forEach((order) => {
//         const prevOrder = prevOrdersRef.current.find(o => o.id === order.id);

//         if (prevOrder && prevOrder.status !== order.status) {
//           showStatusToast(order);

//           // ✅ Open feedback modal instead of redirect
//           if (order.status === "Delivered" && !order.feedbackGiven) {
//             setSelectedOrder(order);
//             setShowModal(true);
//           }
//         }
//       });

//       prevOrdersRef.current = newOrders;
//       setOrders(newOrders);
//     });

//     return () => unsub();
//   }, [nav]);

//   // 🔔 Toasts
//   const showStatusToast = (order) => {
//     const id = order.id;

//     switch (order.status) {
//       case "Accepted":
//         toast.info(`🟢 Order ${id} accepted`);
//         break;
//       case "Preparing":
//         toast.warning(`👨‍🍳 Preparing order ${id}`);
//         break;
//       case "Out for Delivery":
//         toast.info(`🚚 Order ${id} on the way`);
//         break;
//       case "Delivered":
//         toast.success(`✅ Order ${id} delivered!`);
//         break;
//       default:
//         toast(`Order ${id} updated`);
//     }
//   };

//   // ⭐ Submit Feedback
//   const submitFeedback = async () => {
//     if (rating === 0) {
//       toast.error("Please select rating");
//       return;
//     }

//     try {
//       await updateDoc(doc(db, "Order", selectedOrder.id), {
//         feedbackGiven: true,
//         rating: rating,
//         feedback: feedback
//       });

//       toast.success("Feedback submitted!");
//       setShowModal(false);
//       setRating(0);
//       setFeedback("");
//     } catch (err) {
//       toast.error("Error submitting feedback");
//     }
//   };

//   // 🎨 Status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending": return "orange";
//       case "Accepted": return "#17a2b8";
//       case "Preparing": return "#ffc107";
//       case "Out for Delivery": return "#6f42c1";
//       case "Delivered": return "green";
//       default: return "black";
//     }
//   };

//   return (
//     <>
//       <ToastContainer />

//       {/* 🔥 FEEDBACK MODAL */}
//       {showModal && (
//         <div className="modal d-block" style={{background: "rgba(0,0,0,0.5)"}}>
//           <div className="modal-dialog">
//             <div className="modal-content p-4 text-center">

//               <h4>⭐ Give Feedback</h4>

//               {/* ⭐ Stars */}
//               <div className="mb-3">
//                 {[1,2,3,4,5].map((star) => (
//                   <span
//                     key={star}
//                     style={{
//                       fontSize: "30px",
//                       cursor: "pointer",
//                       color: star <= rating ? "gold" : "gray"
//                     }}
//                     onClick={() => setRating(star)}
//                   >
//                     ★
//                   </span>
//                 ))}
//               </div>

//               {/* 📝 Feedback */}
//               <textarea
//                 className="form-control mb-3"
//                 placeholder="Write your feedback..."
//                 value={feedback}
//                 onChange={(e) => setFeedback(e.target.value)}
//               />

//               <button className="btn btn-success" onClick={submitFeedback}>
//                 Submit
//               </button>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* UI */}
//       <section className="banner-area text-center">
//         <div className="container">
//           <h1>My Orders</h1>
//         </div>
//       </section>

//       <div className="container mt-4">
//         {orders.map((order) => (
//           <div key={order.id} className="card p-3 mb-3">
//             <h5>Order ID: {order.id}</h5>

//             <p>
//               Status:{" "}
//               <b style={{ color: getStatusColor(order.status) }}>
//                 {order.status}
//               </b>
//             </p>

//             <p>{order.createdAt?.toDate().toLocaleString()}</p>

//             <Link to={`/orderDetails/${order.id}`} className="btn btn-warning btn-sm">
//               View Details
//             </Link>

//             {/* Manual feedback button */}
//             {order.status === "Delivered" && !order.feedbackGiven && (
//               <button
//                 className="btn btn-success btn-sm mt-2"
//                 onClick={() => {
//                   setSelectedOrder(order);
//                   setShowModal(true);
//                 }}
//               >
//                 Give Feedback ⭐
//               </button>
//             )}

//           </div>
//         ))}
//       </div>
//     </>
//   );
// };









// import React, { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
//   orderBy,
//   doc,
//   updateDoc
// } from "firebase/firestore";
// import { db } from "../../firebase";
// import { Link, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// export const ViewOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [rating, setRating] = useState(0);
//   const [feedback, setFeedback] = useState("");

//   const prevOrdersRef = useRef([]);
//   const nav = useNavigate();

//   useEffect(() => {
//     if (sessionStorage.getItem("isLogin") !== "true") {
//       toast.warning("Please Login First");
//       setTimeout(() => nav("/login"), 1500);
//       return;
//     }

//     const q = query(
//       collection(db, "Order"),
//       where("userId", "==", sessionStorage.getItem("userId")),
//       orderBy("createdAt", "desc")
//     );

//     const unsub = onSnapshot(q, (snapshot) => {
//       const newOrders = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       newOrders.forEach((order) => {
//         const prevOrder = prevOrdersRef.current.find(o => o.id === order.id);

//         if (prevOrder && prevOrder.status !== order.status) {
//           showStatusToast(order);

//           // ✅ Open feedback modal instead of redirect
//           if (order.status === "Delivered" && !order.feedbackGiven) {
//             setSelectedOrder(order);
//             setShowModal(true);
//           }
//         }
//       });

//       prevOrdersRef.current = newOrders;
//       setOrders(newOrders);
//     });

//     return () => unsub();
//   }, [nav]);

//   // 🔔 Toasts
//   const showStatusToast = (order) => {
//     const id = order.id;

//     switch (order.status) {
//       case "Accepted":
//         toast.info(`🟢 Order ${id} accepted`);
//         break;
//       case "Preparing":
//         toast.warning(`👨‍🍳 Preparing order ${id}`);
//         break;
//       case "Out for Delivery":
//         toast.info(`🚚 Order ${id} on the way`);
//         break;
//       case "Delivered":
//         toast.success(`✅ Order ${id} delivered!`);
//         break;
//       default:
//         toast(`Order ${id} updated`);
//     }
//   };

//   // ⭐ Submit Feedback
//   const submitFeedback = async () => {
//     if (rating === 0) {
//       toast.error("Please select rating");
//       return;
//     }

//     try {
//       await updateDoc(doc(db, "Order", selectedOrder.id), {
//         feedbackGiven: true,
//         rating: rating,
//         feedback: feedback
//       });

//       toast.success("Feedback submitted!");
//       setShowModal(false);
//       setRating(0);
//       setFeedback("");
//     } catch (err) {
//       toast.error("Error submitting feedback");
//     }
//   };

//   // 🎨 Status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending": return "orange";
//       case "Accepted": return "#17a2b8";
//       case "Preparing": return "#ffc107";
//       case "Out for Delivery": return "#6f42c1";
//       case "Delivered": return "green";
//       default: return "black";
//     }
//   };

//   return (
//     <>
//       <ToastContainer />

//       {/* 🔥 FEEDBACK MODAL */}
//       {showModal && (
//         <div className="modal d-block" style={{background: "rgba(0,0,0,0.5)"}}>
//           <div className="modal-dialog">
//             <div className="modal-content p-4 text-center">

//               <h4>⭐ Give Feedback</h4>

//               {/* ⭐ Stars */}
//               <div className="mb-3">
//                 {[1,2,3,4,5].map((star) => (
//                   <span
//                     key={star}
//                     style={{
//                       fontSize: "30px",
//                       cursor: "pointer",
//                       color: star <= rating ? "gold" : "gray"
//                     }}
//                     onClick={() => setRating(star)}
//                   >
//                     ★
//                   </span>
//                 ))}
//               </div>

//               {/* 📝 Feedback */}
//               <textarea
//                 className="form-control mb-3"
//                 placeholder="Write your feedback..."
//                 value={feedback}
//                 onChange={(e) => setFeedback(e.target.value)}
//               />

//               <button className="btn btn-success" onClick={submitFeedback}>
//                 Submit
//               </button>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* UI */}
//       <section className="banner-area text-center">
//         <div className="container">
//           <h1>My Orders</h1>
//         </div>
//       </section>

//       <div className="container mt-4">
//         {orders.map((order) => (
//           <div key={order.id} className="card p-3 mb-3">
//             <h5>Order ID: {order.id}</h5>

//             <p>
//               Status:{" "}
//               <b style={{ color: getStatusColor(order.status) }}>
//                 {order.status}
//               </b>
//             </p>

//             <p>{order.createdAt?.toDate().toLocaleString()}</p>

//             <Link to={`/orderDetails/${order.id}`} className="btn btn-warning btn-sm">
//               View Details
//             </Link>

//             {/* Manual feedback button */}
//             {order.status === "Delivered" && !order.feedbackGiven && (
//               <button
//                 className="btn btn-success btn-sm mt-2"
//                 onClick={() => {
//                   setSelectedOrder(order);
//                   setShowModal(true);
//                 }}
//               >
//                 Give Feedback ⭐
//               </button>
//             )}

//           </div>
//         ))}
//       </div>
//     </>
//   );
// };





// import React, { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
//   orderBy,
//   doc,
//   updateDoc
// } from "firebase/firestore";
// import { db } from "../../firebase";
// import { Link, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export const ViewOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [rating, setRating] = useState(0);
//   const [feedback, setFeedback] = useState("");

//   const prevOrdersRef = useRef([]);
//   const shownFeedbackToast = useRef(new Set()); // prevent repeat
//   const nav = useNavigate();

//   useEffect(() => {
//     if (sessionStorage.getItem("isLogin") !== "true") {
//       toast.warning("Please Login First");
//       setTimeout(() => nav("/login"), 1500);
//       return;
//     }

//     const q = query(
//       collection(db, "Order"),
//       where("userId", "==", sessionStorage.getItem("userId")),
//       orderBy("createdAt", "desc") // ✅ latest first
//     );

//     const unsub = onSnapshot(q, (snapshot) => {
//       const newOrders = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       newOrders.forEach((order) => {
//         const prevOrder = prevOrdersRef.current.find(o => o.id === order.id);

//         // 🔄 Status change detection
//         if (prevOrder && prevOrder.status !== order.status) {
//           showStatusToast(order);
//         }

//         // ⭐ When Delivered → Ask Feedback (Toast + Modal)
//         if (
//           order.status === "Delivered" &&
//           !order.feedbackGiven &&
//           !shownFeedbackToast.current.has(order.id)
//         ) {
//           toast.success("✅ Order Delivered! Please give your feedback ⭐");

//           shownFeedbackToast.current.add(order.id);

//           // Auto open modal
//           setSelectedOrder(order);
//           setShowModal(true);
//         }
//       });

//       prevOrdersRef.current = newOrders;
//       setOrders(newOrders);
//     });

//     return () => unsub();
//   }, [nav]);

//   // 🔔 Status Toasts
//   const showStatusToast = (order) => {
//     const id = order.id;

//     switch (order.status) {
//       case "Accepted":
//         toast.info(`🟢 Order ${id} accepted`);
//         break;
//       case "Preparing":
//         toast.warning(`👨‍🍳 Preparing order ${id}`);
//         break;
//       case "Out for Delivery":
//         toast.info(`🚚 Order ${id} on the way`);
//         break;
//       case "Delivered":
//         toast.success(`✅ Order ${id} delivered!`);
//         break;
//       default:
//         toast(`Order ${id} updated`);
//     }
//   };

//   // ⭐ Submit Feedback
//   const submitFeedback = async () => {
//     if (rating === 0) {
//       toast.error("Please select rating");
//       return;
//     }

//     try {
//       await updateDoc(doc(db, "Order", selectedOrder.id), {
//         feedbackGiven: true,
//         rating: rating,
//         feedback: feedback
//       });

//       toast.success("⭐ Thanks for your feedback!");
//       setShowModal(false);
//       setRating(0);
//       setFeedback("");
//     } catch (err) {
//       toast.error("Error submitting feedback");
//     }
//   };

//   // 🎨 Status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending": return "orange";
//       case "Accepted": return "#17a2b8";
//       case "Preparing": return "#ffc107";
//       case "Out for Delivery": return "#6f42c1";
//       case "Delivered": return "green";
//       default: return "black";
//     }
//   };

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* ⭐ FEEDBACK MODAL */}
//       {showModal && (
//         <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content p-4 text-center">

//               <h4>⭐ Rate Your Order</h4>
//               <p>How was your experience?</p>

//               {/* ⭐ Stars */}
//               <div className="mb-3">
//                 {[1,2,3,4,5].map((star) => (
//                   <span
//                     key={star}
//                     style={{
//                       fontSize: "32px",
//                       cursor: "pointer",
//                       color: star <= rating ? "#FFD700" : "#ccc"
//                     }}
//                     onClick={() => setRating(star)}
//                   >
//                     ★
//                   </span>
//                 ))}
//               </div>

//               {/* 📝 Feedback */}
//               <textarea
//                 className="form-control mb-3"
//                 placeholder="Write your feedback..."
//                 value={feedback}
//                 onChange={(e) => setFeedback(e.target.value)}
//               />

//               <div className="d-flex justify-content-center gap-2">
//                 <button className="btn btn-success" onClick={submitFeedback}>
//                   Submit
//                 </button>
//                 <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
//                   Later
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* UI */}
//       <section className="banner-area text-center">
//         <div className="container">
//           <h1>My Orders</h1>
//         </div>
//       </section>

//       <div className="container mt-4">

//         {orders.length === 0 ? (
//           <p>No orders found</p>
//         ) : (
//           orders.map((order) => (
//             <div key={order.id} className="card p-3 mb-3 shadow-sm">

//               <h5>Order ID: {order.id}</h5>

//               <p>
//                 Status:{" "}
//                 <b style={{ color: getStatusColor(order.status) }}>
//                   {order.status}
//                 </b>
//               </p>

//               <p>{order.createdAt?.toDate().toLocaleString()}</p>

//               <Link
//                 to={`/orderDetails/${order.id}`}
//                 className="btn btn-warning btn-sm"
//               >
//                 View Details
//               </Link>

//               {/* Manual Feedback */}
//               {order.status === "Delivered" && !order.feedbackGiven && (
//                 <button
//                   className="btn btn-success btn-sm mt-2"
//                   onClick={() => {
//                     setSelectedOrder(order);
//                     setShowModal(true);
//                   }}
//                 >
//                   Give Feedback ⭐
//                 </button>
//               )}

//             </div>
//           ))
//         )}
//       </div>
//     </>
//   );
// };







// import React, { useEffect, useState, useRef } from "react";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
//   orderBy,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import { db } from "../../firebase";
// import { Link, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export const ViewOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [rating, setRating] = useState(0);
//   const [feedback, setFeedback] = useState("");

//   const prevOrdersRef = useRef([]);
//   const shownPopup = useRef(new Set());

//   const nav = useNavigate();

//   useEffect(() => {
//     if (sessionStorage.getItem("isLogin") !== "true") {
//       toast.warning("Please Login First");
//       setTimeout(() => nav("/login"), 1500);
//       return;
//     }

//     const q = query(
//       collection(db, "Order"),
//       where("userId", "==", sessionStorage.getItem("userId")),
//       orderBy("createdAt", "desc")
//     );

//     const unsub = onSnapshot(q, (snapshot) => {
//       const newOrders = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       newOrders.forEach((order) => {
//         const prev = prevOrdersRef.current.find((o) => o.id === order.id);

//         // 🔔 STATUS CHANGE TOAST
//         if (prev && prev.status !== order.status) {
//           showStatusToast(order);
//         }

//         // ⭐ AUTO POPUP WHEN DELIVERED
//         if (
//           order.status === "Delivered" &&
//           !order.feedbackGiven &&
//           !shownPopup.current.has(order.id)
//         ) {
//           toast.success("✅ Order Delivered! Please give feedback ⭐");

//           shownPopup.current.add(order.id);

//           setSelectedOrder(order);
//           setShowModal(true);
//         }
//       });

//       prevOrdersRef.current = newOrders;
//       setOrders(newOrders);
//     });

//     return () => unsub();
//   }, [nav]);

//   // 🔔 STATUS TOAST FUNCTION
//   const showStatusToast = (order) => {
//     switch (order.status) {
//       case "Accepted":
//         toast.info("🟢 Order Accepted");
//         break;
//       case "Preparing":
//         toast.warning("👨‍🍳 Order Preparing");
//         break;
//       case "Out for Delivery":
//         toast.info("🚚 Out for Delivery");
//         break;
//       case "Delivered":
//         toast.success("✅ Delivered Successfully");
//         break;
//       default:
//         toast("Order Updated");
//     }
//   };

//   // ⭐ SUBMIT FEEDBACK
//   const submitFeedback = async () => {
//     if (rating === 0) {
//       toast.error("Please select rating");
//       return;
//     }

//     try {
//       await updateDoc(doc(db, "Order", selectedOrder.id), {
//         feedbackGiven: true,
//         rating: rating,
//         feedback: feedback,
//       });

//       toast.success("⭐ Feedback sent to Admin!");

//       setShowModal(false);
//       setRating(0);
//       setFeedback("");
//     } catch (err) {
//       toast.error("Error submitting feedback");
//     }
//   };

//   // 🎨 STATUS COLOR
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Pending":
//         return "orange";
//       case "Accepted":
//         return "#17a2b8";
//       case "Preparing":
//         return "#ffc107";
//       case "Out for Delivery":
//         return "#6f42c1";
//       case "Delivered":
//         return "green";
//       default:
//         return "black";
//     }
//   };

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* ⭐ FEEDBACK MODAL */}
//       {showModal && (
//         <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content p-4 text-center">

//               <h4>⭐ Rate Your Order</h4>
//               <p>Share your experience with us</p>

//               {/* ⭐ STAR RATING */}
//               <div className="mb-3">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <span
//                     key={star}
//                     onClick={() => setRating(star)}
//                     style={{
//                       fontSize: "32px",
//                       cursor: "pointer",
//                       color: star <= rating ? "#FFD700" : "#ccc",
//                     }}
//                   >
//                     ★
//                   </span>
//                 ))}
//               </div>

//               {/* 📝 FEEDBACK TEXT */}
//               <textarea
//                 className="form-control mb-3"
//                 placeholder="Write your feedback..."
//                 value={feedback}
//                 onChange={(e) => setFeedback(e.target.value)}
//               />

//               <div className="d-flex justify-content-center gap-2">
//                 <button className="btn btn-success" onClick={submitFeedback}>
//                   Submit
//                 </button>
//                 <button
//                   className="btn btn-secondary"
//                   onClick={() => setShowModal(false)}
//                 >
//                   Later
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* 📦 ORDERS UI */}
//       <section className="banner-area text-center">
//         <div className="container">
//           <h1>My Orders</h1>
//         </div>
//       </section>

//       <div className="container mt-4">
//         {orders.length === 0 ? (
//           <p>No orders found</p>
//         ) : (
//           orders.map((order) => (
//             <div key={order.id} className="card p-3 mb-3 shadow-sm">

//               <h5>Order ID: {order.id}</h5>

//               <p>
//                 Status:{" "}
//                 <b style={{ color: getStatusColor(order.status) }}>
//                   {order.status}
//                 </b>
//               </p>

//               <p>{order.createdAt?.toDate().toLocaleString()}</p>

//               {/* 🔍 VIEW DETAILS */}
//               <Link
//                 to={`/orderDetails/${order.id}`}
//                 className="btn btn-warning btn-sm"
//               >
//                 View Details
//               </Link>

//               {/* ⭐ FEEDBACK BUTTON */}
//               {order.status === "Delivered" && (
//                 <button
//                   className="btn btn-success btn-sm mt-2"
//                   disabled={order.feedbackGiven}
//                   onClick={() => {
//                     setSelectedOrder(order);
//                     setShowModal(true);
//                   }}
//                 >
//                   {order.feedbackGiven ? "Feedback Submitted ✅" : "Give Feedback ⭐"}
//                 </button>
//               )}

//             </div>
//           ))
//         )}
//       </div>
//     </>
//   );
// };




import React, { useEffect, useState, useRef } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const ViewOrders = () => {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const prevOrdersRef = useRef([]);
  const shownPopup = useRef(new Set());

  const nav = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("isLogin") !== "true") {
      toast.warning("Please Login First");
      setTimeout(() => nav("/login"), 1500);
      return;
    }

    const q = query(
      collection(db, "Order"),
      where("userId", "==", sessionStorage.getItem("userId")),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const newOrders = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      newOrders.forEach((order) => {
        const prev = prevOrdersRef.current.find((o) => o.id === order.id);

        // 🔔 STATUS CHANGE TOAST
        if (prev && prev.status !== order.status) {
          showStatusToast(order);
        }

        // ✅ ONLY SHOW POPUP WHEN STATUS CHANGES TO "Delivered"
        if (
          prev && // must have previous value
          prev.status !== "Delivered" && // before NOT delivered
          order.status === "Delivered" && // now delivered
          !order.feedbackGiven &&
          !shownPopup.current.has(order.id)
        ) {
          toast.success("✅ Order Delivered! Please give feedback ⭐");

          shownPopup.current.add(order.id);

          setSelectedOrder(order);
          setShowModal(true);
        }
      });

      prevOrdersRef.current = newOrders;
      setOrders(newOrders);
    });

    return () => unsub();
  }, [nav]);

  // 🔔 STATUS TOAST
  const showStatusToast = (order) => {
    switch (order.status) {
      case "Accepted":
        toast.info("🟢 Order Accepted");
        break;
      case "Preparing":
        toast.warning("👨‍🍳 Order Preparing");
        break;
      case "Out for Delivery":
        toast.info("🚚 Out for Delivery");
        break;
      case "Delivered":
        toast.success("✅ Delivered Successfully");
        break;
      default:
        toast("Order Updated");
    }
  };

  // ⭐ SUBMIT FEEDBACK
  const submitFeedback = async () => {
    if (rating === 0) {
      toast.error("Please select rating");
      return;
    }

    try {
      await updateDoc(doc(db, "Order", selectedOrder.id), {
        feedbackGiven: true,
        rating: rating,
        feedback: feedback,
      });

      toast.success("⭐ Feedback submitted!");

      setShowModal(false);
      setRating(0);
      setFeedback("");
    } catch (err) {
      toast.error("Error submitting feedback");
    }
  };

  // 🎨 STATUS COLOR
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "orange";
      case "Accepted":
        return "#17a2b8";
      case "Preparing":
        return "#ffc107";
      case "Out for Delivery":
        return "#6f42c1";
      case "Delivered":
        return "green";
      default:
        return "black";
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* ⭐ FEEDBACK MODAL */}
      {showModal && selectedOrder && selectedOrder.status === "Delivered" && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4 text-center">

              <h4>⭐ Rate Your Order</h4>
              <p>Share your experience</p>

              {/* ⭐ STARS */}
              <div className="mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setRating(star)}
                    style={{
                      fontSize: "32px",
                      cursor: "pointer",
                      color: star <= rating ? "#FFD700" : "#ccc",
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* TEXT */}
              <textarea
                className="form-control mb-3"
                placeholder="Write feedback..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />

              <button className="btn btn-success" onClick={submitFeedback}>
                Submit
              </button>

            </div>
          </div>
        </div>
      )}

      {/* ORDERS */}
      <div className="container mt-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-3 mb-3">

            <h5>Order ID: {order.id}</h5>

            <p>
              Status:{" "}
              <b style={{ color: getStatusColor(order.status) }}>
                {order.status}
              </b>
            </p>

            <Link to={`/orderDetails/${order.id}`} className="btn btn-warning btn-sm">
              View Details
            </Link>

            {/* ⭐ BUTTON ONLY WHEN DELIVERED */}
            {order.status === "Delivered" && (
              <button
                className="btn btn-success btn-sm mt-2"
                disabled={order.feedbackGiven}
                onClick={() => {
                  setSelectedOrder(order);
                  setShowModal(true);
                }}
              >
                {order.feedbackGiven ? "Feedback Submitted ✅" : "Give Feedback ⭐"}
              </button>
            )}

          </div>
        ))}
      </div>
    </>
  );
};
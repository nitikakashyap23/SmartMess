// import React, { useEffect, useState } from "react";
// import { collection, doc, onSnapshot, orderBy, query, updateDoc, where } from "firebase/firestore";
// // import { db } from "../../firebase";
// import { Link } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import { db } from "../../firebase";

// export const Dasboard = () => {

//   const [totalOrders, setTotalOrders] = useState(0);
//   const [totalCategories, setTotalCategories] = useState(0);
//   const [totalMenuItems, setTotalMenuItems] = useState(0);

//   useEffect(() => {
//     // 🔹 Total Orders
//     const qOrders = query(collection(db, "Order"));
//     const unsubOrders = onSnapshot(qOrders, (snapshot) => {
//       setTotalOrders(snapshot.docs.length);
//     });

//     // 🔹 Total Categories
//     const qCategories = query(collection(db, "categories"));
//     const unsubCategories = onSnapshot(qCategories, (snapshot) => {
//       setTotalCategories(snapshot.docs.length);
//     });

//     // 🔹 Total Menu Items
//     const qMenuItems = query(collection(db, "menuItems"));
//     const unsubMenuItems = onSnapshot(qMenuItems, (snapshot) => {
//       setTotalMenuItems(snapshot.docs.length);
//     });

//     // Cleanup on unmount
//     return () => {
//       unsubOrders();
//       unsubCategories();
//       unsubMenuItems();
//     };
//   }, []);

//   return (
//     <>
//       {/* Header Section */}
//       <section className="banner-area banner-area2 text-center bg-gray-100 py-8">
//         <div className="container mx-auto">
//           <h1 className="text-4xl font-bold text-indigo-700 mb-2">Dashboard</h1>
//           <p className="text-gray-600 italic">
            
//           </p>
//         </div>
//       </section>

//       {/* Stats Cards */}
//       <div className="container mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
//         {/* Total Orders */}
//         <div className="bg-primary shadow-md rounded-2xl p-6 text-center border border-black-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-white">
//           <h2 className="text-xl font-semibold text-gray-800">Total Orders</h2>
//           <p className="text-5xl font-bold text-indigo-600 mt-4">{totalOrders}</p>
//           <p className="text-gray-500 mt-2">Orders placed by users</p>
//         </div>

//         {/* Total Categories */}
//         <div className="bg-warning shadow-md rounded-2xl p-6 text-center border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-white">
//           <h2 className="text-xl font-semibold text-black-800">Total Categories</h2>
//           <p className="text-5xl font-bold text-green-600 mt-4">{totalCategories}</p>
//           <p className="text-gray-500 mt-2">Menu categories available</p>
//         </div>

//         {/* Total Menu Items */}
//         <div className="bg-dark shadow-md rounded-2xl p-6 text-center border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-white">
//           <h2 className="text-xl font-semibold text-gray-800">Total Menu Items</h2>
//           <p className="text-5xl font-bold text-orange-500 mt-4">{totalMenuItems}</p>
//           <p className="text-gray-500 mt-2">Items listed in the menu</p>
//         </div>
//       </div>





      




//       <ToastContainer />
//     </>
//   );
    
// }



// import React, { useEffect, useState } from "react"; // 💡 FIX: Changed "react-dom" to "react"
// import { collection, onSnapshot, query } from "firebase/firestore";
// import { Link } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import { db } from "../../firebase";

// // Define accent colors
// const TEXT_COLOR = "#343a40"; // Dark text for white background
// const ORANGE_ACCENT = "#FFA500"; // Primary brand color for accent

// export const Dasboard = () => {

//     const [totalOrders, setTotalOrders] = useState(0);
//     const [totalCategories, setTotalCategories] = useState(0);
//     const [totalMenuItems, setTotalMenuItems] = useState(0);
//      const [dailyRevenue, setDailyRevenue] = useState(0);

//     useEffect(() => {
//         // ... (Firebase fetch logic remains the same)
//         const qOrders = query(collection(db, "Order"));
//         const unsubOrders = onSnapshot(qOrders, (snapshot) => {
//             setTotalOrders(snapshot.docs.length);
//         });
//         const qCategories = query(collection(db, "categories"));
//         const unsubCategories = onSnapshot(qCategories, (snapshot) => {
//             setTotalCategories(snapshot.docs.length);
//         });
//         const qMenuItems = query(collection(db, "menuItems"));
//         const unsubMenuItems = onSnapshot(qMenuItems, (snapshot) => {
//             setTotalMenuItems(snapshot.docs.length);
//         });
//         return () => {
//             unsubOrders();
//             unsubCategories();
//             unsubMenuItems();
//         };
//     }, []);

//     const cardStyles = {
//         backgroundColor: 'white', 
//         borderRadius: '20px', 
//         // Enhanced, deep shadow for a strong "pop-out" effect
//         boxShadow: '0 15px 40px rgba(0, 0, 0, 0.25), 0 5px 15px rgba(0, 0, 0, 0.15)',
//         border: `1px solid ${ORANGE_ACCENT}33`, 
//         color: TEXT_COLOR, 
//         // Added overflow: 'hidden' to ensure the child elements (body/footer) respect the border radius completely
//         overflow: 'hidden' 
//     };

//     const cardFooterStyles = {
//         backgroundColor: 'rgba(0, 0, 0, 0.03)', 
//         borderTop: '1px solid rgba(0, 0, 0, 0.1)',
//         color: TEXT_COLOR,
//         fontWeight: 'bold',
//         // Ensuring clean rounded corners at the bottom
//         borderBottomLeftRadius: '20px', 
//         borderBottomRightRadius: '20px',
//         borderTopLeftRadius: '0', 
//         borderTopRightRadius: '0',
//     };

//     return (
//         <>
//             {/* Header Section */}
//             <section className="banner-area banner-area2 text-center">
//                 <div className="container">
//                     <h1 className="display-4 text-white">Dashboard</h1>
//                     <p className="pt-2 text-white font-weight-normal lead font-italic"> 
//                         Manage and view your order and menu statistics in one place.
//                     </p>
//                 </div>
//             </section>

//             {/* Stats Cards Section: Sleek White with Popping Shadow */}
//             <section className="dashboard-stats py-5">
//                 <div className="container">
//                     <div className="row justify-content-center">
                        
//                         {/* 1. Total Orders Card */}
//                         <div className="col-md-4 mb-4">
//                             <div className="card h-100 border-0" style={cardStyles}>
//                                 <div className="card-body text-center p-4">
//                                     <h5 className="card-title text-uppercase font-weight-bold d-block mb-2" style={{color: TEXT_COLOR}}>TOTAL ORDERS</h5> 
//                                     <p className="display-3 font-weight-bolder mb-2" style={{color: ORANGE_ACCENT}}>{totalOrders}</p> 
//                                     <p className="card-text text-normal" style={{color: TEXT_COLOR}}>Orders placed by users</p>
//                                 </div>
                                // <Link to="/admin/AdminOrderView" className="card-footer text-decoration-none" style={{...cardFooterStyles, color: ORANGE_ACCENT}}> 
                                //     <small>View Orders <i className="fa fa-arrow-circle-right"></i></small>
                                // </Link>
//                             </div>
//                         </div>

//                         {/* 2. Total Categories Card */}
//                         <div className="col-md-4 mb-4">
//                             <div className="card h-100 border-0" style={cardStyles}>
//                                 <div className="card-body text-center p-4">
//                                     <h5 className="card-title text-uppercase font-weight-bold d-block mb-2" style={{color: TEXT_COLOR}}>TOTAL CATEGORIES</h5>
//                                     <p className="display-3 font-weight-bolder mb-2" style={{color: ORANGE_ACCENT}}>{totalCategories}</p>
//                                     <p className="card-text text-normal" style={{color: TEXT_COLOR}}>Menu categories available</p>
//                                 </div>
//                                 <Link to="/admin/managecategory" className="card-footer text-decoration-none" style={{...cardFooterStyles, color: ORANGE_ACCENT}}>
//                                     <small>Manage Categories <i className="fa fa-arrow-circle-right"></i></small>
//                                 </Link>
//                             </div>
//                         </div>

//                         {/* 3. Total Menu Items Card */}
//                         <div className="col-md-4 mb-4">
//                             <div className="card h-100 border-0" style={cardStyles}>
//                                 <div className="card-body text-center p-4">
//                                     <h5 className="card-title text-uppercase font-weight-bold d-block mb-2" style={{color: TEXT_COLOR}}>TOTAL MENU ITEMS</h5>
//                                     <p className="display-3 font-weight-bolder mb-2" style={{color: ORANGE_ACCENT}}>{totalMenuItems}</p>
//                                     <p className="card-text text-normal" style={{color: TEXT_COLOR}}>Items listed in the menu</p>
//                                 </div>
//                                 <Link to="/admin/managemenuitem" className="card-footer text-decoration-none" style={{...cardFooterStyles, color: ORANGE_ACCENT}}>
//                                     <small>Manage Menu <i className="fa fa-arrow-circle-right"></i></small>
//                                 </Link>
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             </section>

//             <ToastContainer />
//         </>
//     );
// };





// import React, { useEffect, useState, useRef } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { Link } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { db } from "../../firebase";

// const TEXT_COLOR = "#343a40";
// const ORANGE_ACCENT = "#FFA500";

// export const Dasboard = () => {

//     const [totalOrders, setTotalOrders] = useState(0);
//     const [completedOrders, setCompletedOrders] = useState(0); // ✅ NEW
//     const [pendingOrders, setPendingOrders] = useState(0);     // ✅ NEW
//     const [totalCategories, setTotalCategories] = useState(0);
//     const [totalMenuItems, setTotalMenuItems] = useState(0);
//     const [dailyRevenue, setDailyRevenue] = useState(0);
//     const [feedbacks, setFeedbacks] = useState([]);

//     const prevFeedbackCount = useRef(0);

//     useEffect(() => {

//         const startOfDay = new Date();
//         startOfDay.setHours(0, 0, 0, 0);

//         const endOfDay = new Date();
//         endOfDay.setHours(23, 59, 59, 999);

//         // 🔹 Orders + Revenue + Status Count
//         const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {

//             setTotalOrders(snapshot.docs.length);

//             let revenue = 0;
//             let completed = 0;
//             let pending = 0;

//             snapshot.docs.forEach((doc) => {
//                 const data = doc.data();

//                 // 💰 Revenue
//                 if (data.createdAt && data.totalAmount) {
//                     const orderDate = data.createdAt.toDate();

//                     if (orderDate >= startOfDay && orderDate <= endOfDay) {
//                         revenue += Number(data.totalAmount);
//                     }
//                 }

//                 // 📊 Status Count
//                 if (data.status === "completed") {
//                     completed++;
//                 } else {
//                     pending++;
//                 }
//             });

//             setDailyRevenue(revenue);
//             setCompletedOrders(completed);
//             setPendingOrders(pending);
//         });

//         // 🔹 Categories
//         const unsubCategories = onSnapshot(collection(db, "categories"), (snapshot) => {
//             setTotalCategories(snapshot.docs.length);
//         });

//         // 🔹 Menu Items
//         const unsubMenuItems = onSnapshot(collection(db, "menuItems"), (snapshot) => {
//             setTotalMenuItems(snapshot.docs.length);
//         });

//         // 🔹 Feedback
//         const qFeedback = query(collection(db, "feedback"), orderBy("createdAt", "desc"));
//         const unsubFeedback = onSnapshot(qFeedback, (snapshot) => {

//             const data = snapshot.docs.map(doc => ({
//                 id: doc.id,
//                 ...doc.data()
//             }));

//             if (prevFeedbackCount.current && data.length > prevFeedbackCount.current) {
//                 toast.info("⭐ New Feedback Received!");
//             }

//             prevFeedbackCount.current = data.length;
//             setFeedbacks(data);
//         });

//         return () => {
//             unsubOrders();
//             unsubCategories();
//             unsubMenuItems();
//             unsubFeedback();
//         };

//     }, []);

//     const renderStars = (rating = 0) => (
//         <>
//             {[...Array(5)].map((_, i) => (
//                 <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
//                     ★
//                 </span>
//             ))}
//         </>
//     );

//     const cardStyles = {
//         backgroundColor: 'white',
//         borderRadius: '20px',
//         boxShadow: '0 15px 40px rgba(0, 0, 0, 0.25)',
//         border: `1px solid ${ORANGE_ACCENT}33`,
//         overflow: 'hidden'
//     };

//     const cardFooterStyles = {
//         backgroundColor: 'rgba(0, 0, 0, 0.03)',
//         borderTop: '1px solid rgba(0, 0, 0, 0.1)',
//         fontWeight: 'bold',
//     };

//     const latestFeedback = feedbacks[0];

//     return (
//         <>
//             {/* Header */}
//             <section className="banner-area banner-area2 text-center">
//                 <div className="container">
//                     <h1 className="display-4 text-white">Dashboard</h1>
//                 </div>
//             </section>

//             {/* Cards */}
//             <section className="dashboard-stats py-5">
//                 <div className="container">
//                     <div className="row">

//                         <div className="col-md-3 mb-4">
//                             <div style={cardStyles} className="card text-center p-3">
//                                 <h5>TOTAL ORDERS</h5>
//                                 <h2 style={{ color: ORANGE_ACCENT }}>{totalOrders}</h2>
//                             </div>
//                         </div>

//                         <div className="col-md-3 mb-4">
//                             <div style={cardStyles} className="card text-center p-3">
//                                 <h5>CATEGORIES</h5>
//                                 <h2 style={{ color: ORANGE_ACCENT }}>{totalCategories}</h2>
//                             </div>
//                         </div>

//                         <div className="col-md-3 mb-4">
//                             <div style={cardStyles} className="card text-center p-3">
//                                 <h5>MENU ITEMS</h5>
//                                 <h2 style={{ color: ORANGE_ACCENT }}>{totalMenuItems}</h2>
//                             </div>
//                         </div>

//                         <div className="col-md-3 mb-4">
//                             <div style={cardStyles} className="card text-center p-3">
//                                 <h5>DAILY REVENUE</h5>
//                                 <h2 style={{ color: "green" }}>₹ {dailyRevenue.toFixed(2)}</h2>
//                             </div>
//                         </div>

//                         {/* ⭐ Feedback */}
//                         <div className="col-md-4 mb-4">
//                             <div style={cardStyles} className="card text-center p-3">
//                                 <h5>FEEDBACK</h5>
//                                 <h2 style={{ color: ORANGE_ACCENT }}>{feedbacks.length}</h2>

//                                 {latestFeedback && (
//                                     <>
//                                         <div>{renderStars(latestFeedback.rating)}</div>
//                                         <p>"{latestFeedback.message}"</p>
//                                     </>
//                                 )}

//                                 <Link to="/admin/feedback">View Feedback →</Link>
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             </section>

//             {/* 📊 Order Status Table */}
//             <section className="container pb-5">
//                 <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>

//                 <div className="table-responsive mt-3">
//                     <table className="table table-bordered text-center">
//                         <thead style={{ backgroundColor: ORANGE_ACCENT, color: "white" }}>
//                             <tr>
//                                 <th>Status</th>
//                                 <th>Total Orders</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             <tr>
//                                 <td>✅ Completed</td>
//                                 <td>{completedOrders}</td>
//                             </tr>
//                             <tr>
//                                 <td>⏳ Pending</td>
//                                 <td>{pendingOrders}</td>
//                             </tr>
//                         </tbody>
//                     </table>
//                 </div>
//             </section>

//             <ToastContainer position="top-right" autoClose={3000} />
//         </>
//     );
// };



// import React, { useEffect, useState, useRef } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { Link } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { db } from "../../firebase";

// const TEXT_COLOR = "#343a40";
// const ORANGE = "#FFA500";

// export const Dasboard = () => {

//   const [totalOrders, setTotalOrders] = useState(0);
//   const [completedOrders, setCompletedOrders] = useState(0);
//   const [pendingOrders, setPendingOrders] = useState(0);
//   const [totalCategories, setTotalCategories] = useState(0);
//   const [totalMenuItems, setTotalMenuItems] = useState(0);
//   const [dailyRevenue, setDailyRevenue] = useState(0);
//   const [feedbacks, setFeedbacks] = useState([]);

//   const prevFeedbackCount = useRef(0);

//   useEffect(() => {

//     const startOfDay = new Date();
//     startOfDay.setHours(0,0,0,0);

//     const endOfDay = new Date();
//     endOfDay.setHours(23,59,59,999);

//     // 📦 ORDERS
//     const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {

//       let revenue = 0;
//       let completed = 0;
//       let pending = 0;

//       snapshot.docs.forEach(doc => {
//         const data = doc.data();

//         // 💰 DAILY REVENUE
//         if (data.createdAt && data.totalAmount) {
//           const orderDate = data.createdAt.toDate();
//           if (orderDate >= startOfDay && orderDate <= endOfDay) {
//             revenue += Number(data.totalAmount);
//           }
//         }

//         // ✅ COMPLETED STATUS FIX
//         if (data.status === "Delivered") {
//           completed++;
//         } else {
//           pending++;
//         }
//       });

//       setTotalOrders(snapshot.docs.length);
//       setCompletedOrders(completed);
//       setPendingOrders(pending);
//       setDailyRevenue(revenue);

//     });

//     // 📂 CATEGORIES
//     const unsubCategories = onSnapshot(collection(db, "categories"), (snap) => {
//       setTotalCategories(snap.docs.length);
//     });

//     // 🍔 MENU ITEMS
//     const unsubMenu = onSnapshot(collection(db, "menuItems"), (snap) => {
//       setTotalMenuItems(snap.docs.length);
//     });

//     // ⭐ FEEDBACK (REAL-TIME FROM ORDER COLLECTION)
//     const q = query(collection(db, "Order"), orderBy("createdAt", "desc"));

//     const unsubFeedback = onSnapshot(q, (snapshot) => {

//       const fb = snapshot.docs
//         .map(doc => doc.data())
//         .filter(order => order.feedbackGiven);

//       if (prevFeedbackCount.current && fb.length > prevFeedbackCount.current) {
//         toast.info("⭐ New Feedback Received!");
//       }

//       prevFeedbackCount.current = fb.length;
//       setFeedbacks(fb);

//     });

//     return () => {
//       unsubOrders();
//       unsubCategories();
//       unsubMenu();
//       unsubFeedback();
//     };

//   }, []);

//   // ⭐ STAR RENDER
//   const renderStars = (rating = 0) => (
//     <>
//       {[...Array(5)].map((_, i) => (
//         <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
//           ★
//         </span>
//       ))}
//     </>
//   );

//   const cardStyle = {
//     borderRadius: "20px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//     padding: "20px",
//     textAlign: "center",
//     background: "#fff"
//   };

//   const latestFeedback = feedbacks[0];

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* HEADER */}
//       <section className="banner-area banner-area2 text-center">
//         <div className="container">
//           <h1 className="text-white">Dashboard</h1>
//         </div>
//       </section>

//       {/* CARDS */}
//       <div className="container py-5">
//         <div className="row">

//           {/* TOTAL ORDERS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Total Orders</h5>
//               <h2 style={{ color: ORANGE }}>{totalOrders}</h2>
//               <Link to="/admin/orders">View →</Link>
//             </div>
//           </div>

//           {/* CATEGORIES */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Categories</h5>
//               <h2 style={{ color: ORANGE }}>{totalCategories}</h2>
//               <Link to="/admin/categories">View →</Link>
//             </div>
//           </div>

//           {/* MENU ITEMS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Menu Items</h5>
//               <h2 style={{ color: ORANGE }}>{totalMenuItems}</h2>
//               <Link to="/admin/menu">View →</Link>
//             </div>
//           </div>

//           {/* REVENUE */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Daily Revenue</h5>
//               <h2 style={{ color: "green" }}>₹ {dailyRevenue.toFixed(2)}</h2>
//             </div>
//           </div>

//           {/* ⭐ FEEDBACK */}
//           <div className="col-md-4 mb-4">
//             <div style={cardStyle}>
//               <h5>Feedback</h5>
//               <h2 style={{ color: ORANGE }}>{feedbacks.length}</h2>

//               {latestFeedback && (
//                 <>
//                   <div>{renderStars(latestFeedback.rating)}</div>
//                   <p>"{latestFeedback.feedback}"</p>
//                 </>
//               )}

//               <Link to="/admin/feedback">View Feedback →</Link>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* 📊 ORDER STATUS TABLE */}
//       <div className="container pb-5">
//         <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>

//         <div className="table-responsive mt-3">
//           <table className="table table-bordered text-center">

//             <thead style={{ background: ORANGE, color: "#fff" }}>
//               <tr>
//                 <th>Status</th>
//                 <th>Total</th>
//               </tr>
//             </thead>

//             <tbody>
//               <tr>
//                 <td>✅ Completed (Delivered)</td>
//                 <td>{completedOrders}</td>
//               </tr>

//               <tr>
//                 <td>⏳ Pending (All Others)</td>
//                 <td>{pendingOrders}</td>
//               </tr>
//             </tbody>

//           </table>
//         </div>
//       </div>
//     </>
//   );
// };



// import React, { useEffect, useState, useRef } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { Link, useNavigate } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { db } from "../../firebase";

// const TEXT_COLOR = "#343a40";
// const ORANGE = "#FFA500";

// export const Dashboard = () => {
//   const navigate = useNavigate();

//   const [totalOrders, setTotalOrders] = useState(0);
//   const [completedOrders, setCompletedOrders] = useState(0);
//   const [pendingOrders, setPendingOrders] = useState(0);
//   const [totalCategories, setTotalCategories] = useState(0);
//   const [totalMenuItems, setTotalMenuItems] = useState(0);
//   const [dailyRevenue, setDailyRevenue] = useState(0);
//   const [feedbacks, setFeedbacks] = useState([]);

//   const prevFeedbackCount = useRef(0);

//   useEffect(() => {
//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);
//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     // ORDERS
//     const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {
//       let revenue = 0;
//       let completed = 0;
//       let pending = 0;

//       snapshot.docs.forEach((doc) => {
//         const data = doc.data();
//         if (data.createdAt && data.totalAmount) {
//           const orderDate = data.createdAt.toDate();
//           if (orderDate >= startOfDay && orderDate <= endOfDay) {
//             revenue += Number(data.totalAmount);
//           }
//         }

//         if (data.status === "Delivered") completed++;
//         else pending++;
//       });

//       setTotalOrders(snapshot.docs.length);
//       setCompletedOrders(completed);
//       setPendingOrders(pending);
//       setDailyRevenue(revenue);
//     });

//     // CATEGORIES
//     const unsubCategories = onSnapshot(collection(db, "categories"), (snap) => {
//       setTotalCategories(snap.docs.length);
//     });

//     // MENU ITEMS
//     const unsubMenu = onSnapshot(collection(db, "menuItems"), (snap) => {
//       setTotalMenuItems(snap.docs.length);
//     });

//     // FEEDBACK (FROM ORDER COLLECTION)
//     const qFeedback = query(collection(db, "Order"), orderBy("createdAt", "desc"));
//     const unsubFeedback = onSnapshot(qFeedback, (snapshot) => {
//       const fb = snapshot.docs
//         .map((doc) => doc.data())
//         

//       if (prevFeedbackCount.current && fb.length > prevFeedbackCount.current) {
//         toast.info("⭐ New Feedback Received!");
//       }

//       prevFeedbackCount.current = fb.length;
//       setFeedbacks(fb);
//     });

//     return () => {
//       unsubOrders();
//       unsubCategories();
//       unsubMenu();
//       unsubFeedback();
//     };
//   }, []);

//   // STAR RENDER
//   const renderStars = (rating = 0) =>
//     [...Array(5)].map((_, i) => (
//       <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
//         ★
//       </span>
//     ));

//   const cardStyle = {
//     borderRadius: "20px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//     padding: "20px",
//     textAlign: "center",
//     background: "#fff",
//     cursor: "pointer",
//   };

//   const latestFeedback = feedbacks[0];

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* HEADER */}
//       <section className="banner-area banner-area2 text-center">
//         <div className="container">
//           <h1 className="text-white">Dashboard</h1>
//         </div>
//       </section>

//       {/* CARDS */}
//       <div className="container py-5">
//         <div className="row">
//           {/* TOTAL ORDERS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/orders")}>
//               <h5>Total Orders</h5>
//               <h2 style={{ color: ORANGE }}>{totalOrders}</h2>
//               <p>View →</p>
//             </div>
//           </div>

//           {/* CATEGORIES */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/categories")}>
//               <h5>Categories</h5>
//               <h2 style={{ color: ORANGE }}>{totalCategories}</h2>
//               <p>View →</p>
//             </div>
//           </div>

//           {/* MENU ITEMS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/menu")}>
//               <h5>Menu Items</h5>
//               <h2 style={{ color: ORANGE }}>{totalMenuItems}</h2>
//               <p>View →</p>
//             </div>
//           </div>

//           {/* DAILY REVENUE */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Daily Revenue</h5>
//               <h2 style={{ color: "green" }}>₹ {dailyRevenue.toFixed(2)}</h2>
//             </div>
//           </div>

//           {/* FEEDBACK */}
//           <div className="col-md-4 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/feedback")}>
//               <h5>Feedback</h5>
//               <h2 style={{ color: ORANGE }}>{feedbacks.length}</h2>
//               {latestFeedback && (
//                 <>
//                   <div>{renderStars(latestFeedback.rating)}</div>
//                   <p>"{latestFeedback.feedback}"</p>
//                 </>
//               )}
//               <p>View →</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ORDER STATUS TABLE */}
//       <div className="container pb-5">
//         <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>
//         <div className="table-responsive mt-3">
//           <table className="table table-bordered text-center">
//             <thead style={{ background: ORANGE, color: "#fff" }}>
//               <tr>
//                 <th>Status</th>
//                 <th>Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>✅ Completed (Delivered)</td>
//                 <td>{completedOrders}</td>
//               </tr>
//               <tr>
//                 <td>⏳ Pending (All Others)</td>
//                 <td>{pendingOrders}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };



// import React, { useEffect, useState, useRef } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { db } from "../../firebase";

// const TEXT_COLOR = "#343a40";
// const ORANGE = "#FFA500";

// export const Dasboard = () => {
//   const navigate = useNavigate();

//   const [totalOrders, setTotalOrders] = useState(0);
//   const [completedOrders, setCompletedOrders] = useState(0);
//   const [pendingOrders, setPendingOrders] = useState(0);
//   const [totalCategories, setTotalCategories] = useState(0);
//   const [totalMenuItems, setTotalMenuItems] = useState(0);
//   const [dailyRevenue, setDailyRevenue] = useState(0);
//   const [feedbacks, setFeedbacks] = useState([]);

//   const prevFeedbackCount = useRef(0);

//   useEffect(() => {
//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);
//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     // ORDERS
//     const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {
//       let revenue = 0;
//       let completed = 0;
//       let pending = 0;

//       snapshot.docs.forEach((doc) => {
//         const data = doc.data();
//         if (data.createdAt && data.totalAmount) {
//           const orderDate = data.createdAt.toDate();
//           if (orderDate >= startOfDay && orderDate <= endOfDay) {
//             revenue += Number(data.totalAmount);
//           }
//         }

//         if (data.status === "Delivered") completed++;
//         else pending++;
//       });

//       setTotalOrders(snapshot.docs.length);
//       setCompletedOrders(completed);
//       setPendingOrders(pending);
//       setDailyRevenue(revenue);
//     });

//     // CATEGORIES
//     const unsubCategories = onSnapshot(collection(db, "categories"), (snap) => {
//       setTotalCategories(snap.docs.length);
//     });

//     // MENU ITEMS
//     const unsubMenu = onSnapshot(collection(db, "menuItems"), (snap) => {
//       setTotalMenuItems(snap.docs.length);
//     });

//     // FEEDBACK
//    const qFeedback = query(collection(db, "feedback"), orderBy("createdAt", "desc"));
//     const unsubFeedback = onSnapshot(qFeedback, (snapshot) => {
//       const fb = snapshot.docs
//         .map((doc) => ({ id: doc.id, ...doc.data() }))
        

//       if (prevFeedbackCount.current && fb.length > prevFeedbackCount.current) {
//         toast.info("⭐ New Feedback Received!");
//       }

//       prevFeedbackCount.current = fb.length;
//       setFeedbacks(fb);
//     });

//     return () => {
//       unsubOrders();
//       unsubCategories();
//       unsubMenu();
//       unsubFeedback();
//     };
//   }, []);

//   const renderStars = (rating = 0) =>
//     [...Array(5)].map((_, i) => (
//       <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
//         ★
//       </span>
//     ));

//   const cardStyle = {
//     borderRadius: "20px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//     padding: "20px",
//     textAlign: "center",
//     background: "#fff",
//     cursor: "pointer",
//   };

//   const latestFeedback = feedbacks[0];

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       <section className="banner-area banner-area2 text-center">
//         <div className="container">
//           <h1 className="text-white">Dashboard</h1>
//         </div>
//       </section>

//       <div className="container py-5">
//         <div className="row">
//           {/* TOTAL ORDERS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/orders")}>
//               <h5>Total Orders</h5>
//               <h2 style={{ color: ORANGE }}>{totalOrders}</h2>
//               <p></p>
              
//             </div>
//           </div>

//           {/* CATEGORIES */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/categories")}>
//               <h5>Categories</h5>
//               <h2 style={{ color: ORANGE }}>{totalCategories}</h2>
//               <p></p>
//             </div>
//           </div>

//           {/* MENU ITEMS */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/menu")}>
//               <h5>Menu Items</h5>
//               <h2 style={{ color: ORANGE }}>{totalMenuItems}</h2>
//               <p></p>
//             </div>
//           </div>

//           {/* DAILY REVENUE */}
//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Daily Revenue</h5>
//               <h2 style={{ color: "green" }}>₹ {dailyRevenue.toFixed(2)}</h2>
//             </div>
//           </div>

//           {/* FEEDBACK */}
//           <div className="col-md-4 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/feedback")}>
//               <h5>Feedback</h5>
//               <h2 style={{ color: ORANGE }}>{feedbacks.length}</h2>
//               {latestFeedback && (
//                 <>
//                   <div>{renderStars(latestFeedback.rating)}</div>
//                   <p>"{latestFeedback.message}"</p>
//                 </>
//               )}
//               <p>View →</p>

//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container pb-5">
//         <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>
//         <div className="table-responsive mt-3">
//           <table className="table table-bordered text-center">
//             <thead style={{ background: ORANGE, color: "#fff" }}>
//               <tr>
//                 <th>Status</th>
//                 <th>Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>✅ Completed (Delivered)</td>
//                 <td>{completedOrders}</td>
//               </tr>
//               <tr>
//                 <td>⏳ Pending (All Others)</td>
//                 <td>{pendingOrders}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };



// import React, { useEffect, useState, useRef } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { db } from "../../firebase";

// const TEXT_COLOR = "#343a40";
// const ORANGE = "#FFA500";

// export const Dasboard = () => {
//   const navigate = useNavigate();

//   const [totalOrders, setTotalOrders] = useState(0);
//   const [completedOrders, setCompletedOrders] = useState(0);
//   const [pendingOrders, setPendingOrders] = useState(0);
//   const [totalCategories, setTotalCategories] = useState(0);
//   const [totalMenuItems, setTotalMenuItems] = useState(0);
//   const [dailyRevenue, setDailyRevenue] = useState(0);
//   const [feedbacks, setFeedbacks] = useState([]);

//   const prevFeedbackCount = useRef(0);

//   useEffect(() => {
//     const startOfDay = new Date();
//     startOfDay.setHours(0, 0, 0, 0);

//     const endOfDay = new Date();
//     endOfDay.setHours(23, 59, 59, 999);

//     // ===================== ORDERS =====================
//     const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {
//       let revenue = 0;
//       let completed = 0;
//       let pending = 0;

//       snapshot.docs.forEach((doc) => {
//         const data = doc.data();

//         if (data.createdAt && data.totalAmount) {
//           const orderDate = data.createdAt.toDate();

//           if (orderDate >= startOfDay && orderDate <= endOfDay) {
//             revenue += Number(data.totalAmount);
//           }
//         }

//         if (data.status === "Delivered") completed++;
//         else pending++;
//       });

//       setTotalOrders(snapshot.docs.length);
//       setCompletedOrders(completed);
//       setPendingOrders(pending);
//       setDailyRevenue(revenue);
//     });

//     // ===================== CATEGORIES =====================
//     const unsubCategories = onSnapshot(collection(db, "categories"), (snap) => {
//       setTotalCategories(snap.docs.length);
//     });

//     // ===================== MENU ITEMS =====================
//     const unsubMenu = onSnapshot(collection(db, "menuItems"), (snap) => {
//       setTotalMenuItems(snap.docs.length);
//     });

//     // ===================== FEEDBACK (FIXED) =====================
//     const qFeedback = query(
//       collection(db, "feedback"),
//       orderBy("createdAt", "desc")
//     );

//     const unsubFeedback = onSnapshot(qFeedback, (snapshot) => {
//       const fb = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       // 🔔 Toast for new feedback
//       if (
//         prevFeedbackCount.current !== 0 &&
//         fb.length > prevFeedbackCount.current
//       ) {
//         toast.info("⭐ New Feedback Received!");
//       }

//       prevFeedbackCount.current = fb.length;

//       setFeedbacks(fb);
//     });

//     return () => {
//       unsubOrders();
//       unsubCategories();
//       unsubMenu();
//       unsubFeedback();
//     };
//   }, []);

//   // ===================== STAR RENDER =====================
//   const renderStars = (rating = 0) =>
//     [...Array(5)].map((_, i) => (
//       <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
//         ★
//       </span>
//     ));

//   const cardStyle = {
//     borderRadius: "20px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//     padding: "20px",
//     textAlign: "center",
//     background: "#fff",
//     cursor: "pointer",
//   };

//   const latestFeedback = feedbacks?.[0];

//   return (
//     <>
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* ===================== HEADER ===================== */}
//       <section className="banner-area banner-area2 text-center">
//         <div className="container">
//           <h1 className="text-white">Dashboard</h1>
//         </div>
//       </section>

//       {/* ===================== CARDS ===================== */}
//       <div className="container py-5">
//         <div className="row">

//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/orders")}>
//               <h5>Total Orders</h5>
//               <h2 style={{ color: ORANGE }}>{totalOrders}</h2>
//             </div>
//           </div>

//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/categories")}>
//               <h5>Categories</h5>
//               <h2 style={{ color: ORANGE }}>{totalCategories}</h2>
//             </div>
//           </div>

//           <div className="col-md-3 mb-4">
//             <div style={cardStyle} onClick={() => navigate("/admin/menu")}>
//               <h5>Menu Items</h5>
//               <h2 style={{ color: ORANGE }}>{totalMenuItems}</h2>
//             </div>
//           </div>

//           <div className="col-md-3 mb-4">
//             <div style={cardStyle}>
//               <h5>Daily Revenue</h5>
//               <h2 style={{ color: "green" }}>
//                 ₹ {dailyRevenue.toFixed(2)}
//               </h2>
//             </div>
//           </div>

//           {/* ===================== FEEDBACK CARD ===================== */}
//           <div className="col-md-4 mb-4">
//             <div
//               style={cardStyle}
//               onClick={() => navigate("/admin/feedback")}
//             >
//               <h5>Feedback</h5>
//               <h2 style={{ color: ORANGE }}>{feedbacks.length}</h2>

//               {latestFeedback ? (
//                 <>
//                   <div>{renderStars(latestFeedback.rating)}</div>
//                   <p>"{latestFeedback.message}"</p>
//                 </>
//               ) : (
//                 <p>No feedback yet</p>
//               )}

//               <p>View →</p>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* ===================== ORDER STATUS ===================== */}
//       <div className="container pb-5">
//         <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>

//         <div className="table-responsive mt-3">
//           <table className="table table-bordered text-center">
//             <thead style={{ background: ORANGE, color: "#fff" }}>
//               <tr>
//                 <th>Status</th>
//                 <th>Total</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>✅ Completed (Delivered)</td>
//                 <td>{completedOrders}</td>
//               </tr>
//               <tr>
//                 <td>⏳ Pending</td>
//                 <td>{pendingOrders}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };



import React, { useEffect, useState, useRef } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../../firebase";

const TEXT_COLOR = "#343a40";
const ORANGE = "#FFA500";

export const Dasboard = () => {
  const navigate = useNavigate();

  const [totalOrders, setTotalOrders] = useState(0);
  const [completedOrders, setCompletedOrders] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [totalMenuItems, setTotalMenuItems] = useState(0);
  const [dailyRevenue, setDailyRevenue] = useState(0);
  const [feedbacks, setFeedbacks] = useState([]);
  const [totalOffers, setTotalOffers] = useState(0);

  const prevFeedbackCount = useRef(0);

  useEffect(() => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // ===================== ORDERS =====================
    const unsubOrders = onSnapshot(collection(db, "Order"), (snapshot) => {
      let revenue = 0;
      let completed = 0;
      let pending = 0;

      snapshot.docs.forEach((doc) => {
        const data = doc.data();

        if (data.createdAt && data.totalAmount) {
          const orderDate = data.createdAt.toDate();

          if (orderDate >= startOfDay && orderDate <= endOfDay) {
            revenue += Number(data.totalAmount);
          }
        }

        if (data.status === "Delivered") completed++;
        else pending++;
      });

      setTotalOrders(snapshot.docs.length);
      setCompletedOrders(completed);
      setPendingOrders(pending);
      setDailyRevenue(revenue);
     setFeedbacks(feedbacks);
    });

    // ===================== CATEGORIES =====================
    const unsubCategories = onSnapshot(collection(db, "categories"), (snap) => {
      setTotalCategories(snap.docs.length);
    });

    // ===================== MENU ITEMS =====================
    const unsubMenu = onSnapshot(collection(db, "menuItems"), (snap) => {
      setTotalMenuItems(snap.docs.length);
    });

    // ===================== FEEDBACK (REAL-TIME FIX) =====================
    const unsubFeedback = onSnapshot(collection(db, "feedback"), (snapshot) => {
      let fb = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // ✅ Sort manually (latest first)
      fb.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.seconds - a.createdAt.seconds;
      });

      // 🔔 Toast when new feedback comes
      if (
        prevFeedbackCount.current !== 0 &&
        fb.length > prevFeedbackCount.current
      ) {
        toast.info("⭐ New Feedback Received!");
      }

      prevFeedbackCount.current = fb.length;

      setFeedbacks(fb);
    });

    // ===================== OFFERS =====================
    const unsubOffers = onSnapshot(collection(db, "offers"), (snapshot) => {
      setTotalOffers(snapshot.docs.length);
    });

    return () => {
      unsubOrders();
      unsubCategories();
      unsubMenu();
      unsubFeedback();
      unsubOffers();
    };
  }, []);

  // ===================== STAR RENDER =====================
  const renderStars = (rating = 0) =>
    [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? "#FFD700" : "#ddd" }}>
        ★
      </span>
    ));

  const cardStyle = {
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    padding: "20px",
    textAlign: "center",
    background: "#fff",
    cursor: "pointer",
  };

  const latestFeedback = feedbacks?.[0];

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <section className="banner-area banner-area2 text-center">
        <div className="container">
          <h1 className="text-white">Dashboard</h1>
        </div>
      </section>

      <div className="container py-5">
        <div className="row">

          <div className="col-md-3 mb-4">
            <div style={cardStyle} onClick={() => navigate("/admin")}>
              <h5>Total Orders</h5>
              <h2 style={{ color: ORANGE }}>{totalOrders}</h2>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div style={cardStyle} onClick={() => navigate("/admin")}>
              <h5>Categories</h5>
              <h2 style={{ color: ORANGE }}>{totalCategories}</h2>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div style={cardStyle} onClick={() => navigate("/admin")}>
              <h5>Menu Items</h5>
              <h2 style={{ color: ORANGE }}>{totalMenuItems}</h2>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div style={cardStyle}>
              <h5>Daily Revenue</h5>
              <h2 style={{ color: "green" }}>
                ₹ {dailyRevenue.toFixed(2)}
              </h2>
            </div>
          </div>

          {/* ===================== FEEDBACK ===================== */}
          <div className="col-md-4 mb-4">
            <div
              style={cardStyle}
              onClick={() => navigate("/admin/feedback")}
            >
              <h5>Feedback</h5>
              <h2 style={{ color: ORANGE }}>{feedbacks.length}</h2>

              {latestFeedback ? (
                <>
                  <div>{renderStars(latestFeedback.rating)}</div>
                  <p>"{latestFeedback.message}"</p>
                </>
              ) : (
                <p>No feedback yet</p>
              )}

              <p>View →</p>
            </div>
          </div>

          {/* ===================== OFFERS ===================== */}
          <div className="col-md-4 mb-4">
            <div
              style={cardStyle}
              onClick={() => navigate("/admin/ManageOffer")}
            >
              <h5>Total Offers</h5>
              <h2 style={{ color: ORANGE }}>{totalOffers}</h2>
              <p>View →</p>
            </div>
          </div>

        </div>
      </div>

      <div className="container pb-5">
        <h3 style={{ color: TEXT_COLOR }}>Order Status Overview</h3>

        <div className="table-responsive mt-3">
          <table className="table table-bordered text-center">
            <thead style={{ background: ORANGE, color: "#fff" }}>
              <tr>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>✅ Completed (Delivered)</td>
                <td>{completedOrders}</td>
              </tr>
              <tr>
                <td>⏳ Pending</td>
                <td>{pendingOrders}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};




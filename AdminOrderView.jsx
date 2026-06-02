// import React, { useEffect, useState } from "react";
// import { collection, doc, onSnapshot, orderBy, query, updateDoc, where } from "firebase/firestore";
// // import { db } from "../../firebase";
// import { Link } from "react-router-dom";
// import { db } from "../../../firebase";
// import { toast, ToastContainer } from "react-toastify";

// export const AdminOrderView = () => {
//     const [orders, setOrders] = useState([]);

//     useEffect(() => {
//         const q = query(
//             collection(db, "Order")
//             // where("userId", "==", sessionStorage.getItem("userId"))
//         );

//         const unsub = onSnapshot(q, (snapshot) => {
//             setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//         });

//         return () => unsub();
//     }, []);

//     const statuschange = (id,status) => {
//         console.log(id);

//         if (status == "Pending"){
//             console.log(status);
            
//             updateDoc(doc(db, "Order", id), {
//                 status: "Accepted"
//             }).then(() => {
//                 toast.success("Accepted")
//             }).catch(() => {
//                 toast.error("Not Updated")
//             })
//         }
//         else{
//             console.log(status);
//             updateDoc(doc(db, "Order", id), {
//                 status: "Done"
//             }).then(() => {
//                 toast.success("Accepted")
//             }).catch(() => {
//                 toast.error("Not Updated")
//             })
//         }

//     }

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
//                                         <p className="mb-1">Payment: <b>{order.orderId || "Done"}</b></p>
//                                         <p className="mb-1">
//                                             Date:{" "}
//                                             {order.createdAt?.toDate().toLocaleString()}
//                                         </p>
//                                         <p className="mb-1">Email: {order.email}</p>
//                                         <button
//                                             onClick={()=>{
//                                                 statuschange(order.id, order.status)
//                                             }}
//                                             className="btn btn-sm btn-success mt-2"
//                                         >
//                                             {order.status=="Pending"?
//                                             "Accept"
//                                         :
//                                                 order.status =="Accepted"?
//                                         "Complete"
//                                         :
//                                         "Done"
//                                         }
//                                         </button>
//                                         <Link
//                                             to={`/admin/AdminOrderDetails/${order.id}`}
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




import React, { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { Link } from "react-router-dom";
import { db } from "../../../firebase";
import { toast, ToastContainer } from "react-toastify";

export const AdminOrderView = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "Order"),
      orderBy("createdAt", "desc") // ✅ latest orders on top
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setOrders(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  // ✅ Status flow handler
  const statuschange = async (id, currentStatus) => {
    let nextStatus = "";
    let message = "";

    switch (currentStatus) {
      case "Pending":
        nextStatus = "Accepted";
        message = "Order Accepted ✅";
        break;

      case "Accepted":
        nextStatus = "Preparing";
        message = "Order is being Prepared 👨‍🍳";
        break;

      case "Preparing":
        nextStatus = "Out for Delivery";
        message = "Order Out for Delivery 🚚";
        break;

      case "Out for Delivery":
        nextStatus = "Delivered";
        message = "Order Delivered 🎉";
        break;

      default:
        return;
    }

    try {
      await updateDoc(doc(db, "Order", id), {
        status: nextStatus,
      });
      toast.success(message);
    } catch (error) {
      toast.error("Status not updated ❌");
    }
  };

  // ✅ Button label logic
  const getButtonText = (status) => {
    switch (status) {
      case "Pending":
        return "Accept";
      case "Accepted":
        return "Start Preparing";
      case "Preparing":
        return "Out for Delivery";
      case "Out for Delivery":
        return "Mark Delivered";
      default:
        return "Done";
    }
  };

  return (
    <>
      <ToastContainer />

      <section className="banner-area banner-area2 text-center">
        <div className="container">
          <h1>
            <i>My Orders</i>
          </h1>
          <p className="pt-2">
            <i>Track your placed orders</i>
          </p>
        </div>
      </section>

      <section className="order-area section-padding">
        <div className="container">
          {orders.length > 0 ? (
            <div className="row justify-content-center">
              {orders.map((order, index) => (
                <div className="col-md-7 mb-4" key={order.id}>
                  <div className="card shadow-lg rounded p-3">
                    <h5>
                      <span>{index + 1}. </span>
                      Order ID: {order.id}
                    </h5>

                    <p>
                      Status: <b>{order.status}</b>
                    </p>

                    <p>
                      Payment: <b>{order.orderId || "Done"}</b>
                    </p>

                    <p>
                      Date:{" "}
                      {order.createdAt
                        ?.toDate()
                        .toLocaleString()}
                    </p>

                    <p>Email: {order.email}</p>

                    <button
                      onClick={() =>
                        statuschange(order.id, order.status)
                      }
                      className="btn btn-sm btn-success mt-2"
                      disabled={order.status === "Delivered"}
                    >
                      {getButtonText(order.status)}
                    </button>

                    <Link
                      to={`/admin/AdminOrderDetails/${order.id}`}
                      className="btn btn-sm btn-warning mt-2 ms-2"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted">
              <p>No orders found.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
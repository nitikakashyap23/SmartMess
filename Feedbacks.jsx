// import { addDoc, collection, Timestamp } from "firebase/firestore";
// import { db } from "../../firebase";
// import { useState } from "react";

// export const FeedbackForm = () => {

//     const [name, setName] = useState("");
//     const [rating, setRating] = useState(5);
//     const [message, setMessage] = useState("");

//     const submitFeedback = async (e) => {
//         e.preventDefault();

//         await addDoc(collection(db, "feedback"), {
//             name,
//             rating,
//             message,
//             createdAt: Timestamp.now()

            
//         });

//         alert("Feedback Sent!");
//     };

//     return (
//         <form onSubmit={submitFeedback}>
//             <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
//             <select onChange={(e) => setRating(e.target.value)}>
//                 <option value="5">5 ⭐</option>
//                 <option value="4">4 ⭐</option>
//             </select>
//             <textarea placeholder="Message" onChange={(e) => setMessage(e.target.value)} />
//             <button>Submit</button>
//         </form>
//     );
// };



import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useState } from "react";

export const FeedbackForm = () => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitFeedback = async (e) => {
    e.preventDefault();

    if (!name || !message) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "feedback"), {
        userId,
        rating: Number(rating),
        message,
        createdAt: Timestamp.now(),
      });

      alert("✅ Feedback Sent!");

      // reset form
      setName("");
      setRating(5);
      setMessage("");
    } catch (error) {
      console.error(error);
      alert("❌ Error sending feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Give Feedback</h2>

      <form onSubmit={submitFeedback}>
        <input
          className="form-control mb-3"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          className="form-control mb-3"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        <textarea
          className="form-control mb-3"
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};





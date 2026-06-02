import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

export const UserOffers = () => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "offers"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const offerList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOffers(offerList);
    });

    return () => unsub();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Latest Offers</h2>
      {offers.length === 0 ? (
        <p>No offers available</p>
      ) : (
        <div className="list-group">
          {offers.map((offer) => (
            <div key={offer.id} className="list-group-item mb-2">
              <h5>{offer.title}</h5>
              <p>{offer.description}</p>
              <small>
                {offer.createdAt?.toDate().toLocaleString() || "Just now"}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
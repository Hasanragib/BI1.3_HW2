import { useState } from "react";
import useFetch from "../useFetch";

const Hotels = () => {
  const [successMessage, setSuccessMessage] = useState("");

  const { data, loading, error } = useFetch(
    "https://be-4-3-hw-2-eta.vercel.app/hotels",
  );

  console.log(data);

  const handleDelete = async (hotelId) => {
    try {
      const response = await fetch(
        `https://be-4-3-hw-2-eta.vercel.app/hotels/${hotelId}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw "Failed to delete hotel";
      } else {
        const data = await response.json();
        if (data) {
          setSuccessMessage("Hotel deleted successfully.");

          setTimeout(() => {
            window.location.reload();
          }, 3000);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1> All Hotels</h1>
      <ul>
        {data
          ? data.map((hotel) => (
              <li key={hotel._id}>
                <h4>
                  {hotel.name}{" "}
                  <button onClick={() => handleDelete(hotel._id)}>
                    Delete
                  </button>
                </h4>
              </li>
            ))
          : loading && <p>Loading</p>}
      </ul>
      <p>{successMessage}</p>
    </div>
  );
};

export default Hotels;

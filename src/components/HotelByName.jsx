import useFetch from "../useFetch";

const HotelByName = ({ hotelName }) => {
  const { data, loading, error } = useFetch(
    `https://be-4-3-hw-2-eta.vercel.app/hotels/${hotelName}`,
  );

  console.log(data);

  return (
    <div>
      {data ? (
        <>
          <h1>{data.name}</h1>
          <p>
            <strong>Location: </strong>
            {data.location}
          </p>
          <p>
            <strong>Rating: </strong>
            {data.rating}
          </p>
          <p>
            <strong>Price Range: </strong>
            {data.priceRange}
          </p>
        </>
      ) : (
        loading && <p>Loading</p>
      )}
    </div>
  );
};

export default HotelByName;

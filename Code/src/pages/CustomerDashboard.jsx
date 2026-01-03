
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

const CustomerDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);

  // Filter states
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [parking, setParking] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("evaldata")) || [];
    setRestaurants(data);
  }, []);


  const filteredRestaurants = restaurants.filter((item) => {
    const matchesSearch =
      item.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
      item.address.toLowerCase().includes(search.toLowerCase());

    const matchesType = type ? item.type === type : true;

    const matchesParking =
      parking === ""
        ? true
        : item.parkingLot === (parking === "true");

    return matchesSearch && matchesType && matchesParking;
  });

  
  return (
    <div>
      <Navbar
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        parking={parking}
        setParking={setParking}
      />

      <div style={{ padding: "10px" }}>
        {filteredRestaurants.length === 0 ? (
          <p>No restaurants found</p>
        ) : (
          filteredRestaurants.map((item) => (
            <RestaurantCard
              key={item.restaurantID}
              data={item}
              isAdmin={false}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;

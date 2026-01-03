
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import RestaurantForm from "../components/RestaurantForm";
import RestaurantCard from "../components/RestaurantCard";

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("evaldata")) || [];
    setRestaurants(data);
  }, []);

  const handleAddRestaurant = (newRestaurant) => {
    const updatedData = [...restaurants, newRestaurant];
    localStorage.setItem("evaldata", JSON.stringify(updatedData));
    setRestaurants(updatedData);
    alert("Restaurant added successfully");
  };

  
  const handleDelete = (id) => {
    if (!confirm("Are you sure you want to delete?")) return;

    const filteredData = restaurants.filter(
      (item) => item.restaurantID !== id
    );

    localStorage.setItem("evaldata", JSON.stringify(filteredData));
    setRestaurants(filteredData);
    alert("Restaurant deleted successfully");
  };


  const handleUpdate = (restaurant) => {
    navigate("/admin/restaurants/update", { state: restaurant });
    <RestaurantCard
  data={item}
  isAdmin={true}
  onUpdate={handleUpdate}
/>

  };

  
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex", gap: "20px", padding: "10px" }}>
    
        <RestaurantForm onAdd={handleAddRestaurant} />

        
        <div>
          {restaurants.length === 0 ? (
            <p>No restaurants available</p>
          ) : (
            restaurants.map((item) => (
              <RestaurantCard
                key={item.restaurantID}
                data={item}
                isAdmin={true}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

import { useState } from "react";

const RestaurantForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("Rajasthani");
  const [parkingLot, setParkingLot] = useState(true);

  const imageUrl =
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5";

  const handleSubmit = () => {
    if (!name || !address) {
      alert("All fields are required");
      return;
    }

    const newRestaurant = {
      restaurantID: Date.now(),
      restaurantName: name,
      address,
      type,
      parkingLot,
      imageUrl,
    };

    onAdd(newRestaurant);

    
    setName("");
    setAddress("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "300px" }}>
      <h3>Add Restaurant</h3>

      <input
        placeholder="Restaurant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <br /><br />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>
      <br /><br />

      <select
        value={parkingLot}
        onChange={(e) => setParkingLot(e.target.value === "true")}
      >
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>
      <br /><br />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
};

export default RestaurantForm;

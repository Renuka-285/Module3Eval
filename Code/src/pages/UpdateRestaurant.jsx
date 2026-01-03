
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const UpdateRestaurant = () => {
  const navigate = useNavigate();
  const location = useLocation();

  
  if (!location.state) {
    return <h3>No restaurant data found</h3>;
  }

  const restaurant = location.state;

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("");
  const [parkingLot, setParkingLot] = useState(true);

  
  useEffect(() => {
    setName(restaurant.restaurantName);
    setAddress(restaurant.address);
    setType(restaurant.type);
    setParkingLot(restaurant.parkingLot);
  }, [restaurant]);

  const handleUpdate = () => {
    if (!name || !address) {
      alert("All fields required");
      return;
    }

    if (!confirm("Are you sure you want to update?")) return;

    const data = JSON.parse(localStorage.getItem("evaldata")) || [];

    const updatedData = data.map((item) =>
      item.restaurantID === restaurant.restaurantID
        ? {
            ...item,
            restaurantName: name,
            address,
            type,
            parkingLot,
          }
        : item
    );

    localStorage.setItem("evaldata", JSON.stringify(updatedData));

    alert("Restaurant updated successfully");
    navigate("/admin/dashboard");
  };

  
  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Restaurant</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input value={address} onChange={(e) => setAddress(e.target.value)} />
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

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
};

export default UpdateRestaurant;

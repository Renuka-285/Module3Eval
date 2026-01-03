import { Routes, Route, BrowserRouter } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import UpdateRestaurant from "./pages/UpdateRestaurant";

import ProtectedRoute from "./components/ProtectedRoute";



function App(){
return (
  <Routes>
    <Route path="/" element={<Login />} />

    <Route
      path="/admin/dashboard"
      element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      }
    />

    <Route
      path="/customers/dashboard"
      element={
        <ProtectedRoute role="customer">
          <CustomerDashboard />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin/restaurants/update"
      element={
        <ProtectedRoute role="admin">
          <UpdateRestaurant />
        </ProtectedRoute>
      }
    />
  </Routes>
);


}
export default App;

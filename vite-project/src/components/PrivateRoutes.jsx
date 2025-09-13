import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  // Retrieve the user data object from local storage
  const user = localStorage.getItem("user");

  // Check if the 'user' object exists.
  // If it doesn't, redirect to the login page.
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  // If the user object exists, allow access to the private route
  return children;
};

export default PrivateRoute;
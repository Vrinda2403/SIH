import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Index from "./components/Index";
import Screen from "./components/Screen";
import Camera from "./components/Camera";
import Dashboard from "./components/Dashboard";
import PrivateRoute from "./components/PrivateRoutes";
import './index.css';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900">
  
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private routes */}
        <Route path="/" element={
          <PrivateRoute>
            <Index />
          </PrivateRoute>
        } />
        <Route path="/screen" element={
          <PrivateRoute>
            <Screen />
          </PrivateRoute>
        } />
        <Route path="/camera" element={
          <PrivateRoute>
            <Camera />
          </PrivateRoute>
        } />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
      </Routes>
    </Router>

</div>
  );
};

export default App;

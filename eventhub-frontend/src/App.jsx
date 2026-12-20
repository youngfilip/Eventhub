import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/attendee/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Footer from "./components/Footer";
import EventDetails from "./pages/attendee/EventDetails";
import PaymentCallback from "./pages/attendee/PaymentCallback";
import MyTickets from "./pages/attendee/MyTickets";
import QRScanner from "./pages/organiser/QRScanner";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/payment/callback" element={<PaymentCallback />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-tickets" element={<MyTickets />} />
        <Route path="/organiser/qr-scanner" element={<QRScanner />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

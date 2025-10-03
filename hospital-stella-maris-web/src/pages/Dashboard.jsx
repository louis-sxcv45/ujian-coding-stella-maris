import "./Dashboard.css";
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { FaBell } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SOCKET_URL = "http://localhost:3000"; // Server Node.js

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [notifications, setNotifications] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    if (user?.role !== "pasien") return;

    const socket = io(SOCKET_URL, { transports: ["websocket"] });

    socket.on("connect", () => {
      console.log("🔌 Socket connected:", socket.id);
    });

    socket.on("checkout", (data) => {
      console.log("📩 Notifikasi diterima:", data);

      toast.info(`✅ Checkout baru: ${data.patientName} membeli ${data.drugName}`, {
        position: "top-right",
        autoClose: 5000,
      });

      setNotifications((prev) => [data, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, [user?.role]);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Dashboard</h2>

        <div className="user-info">
          <p>Hi, {user?.name}</p>

          {user?.role === "pasien" && (
            <div className="notification">
              <FaBell size={20} />
              {notifications.length > 0 && (
                <span className="badge">{notifications.length}</span>
              )}
              <div className="notif-dropdown">
                {notifications.length === 0 ? (
                  <p>Tidak ada notifikasi</p>
                ) : (
                  notifications.map((notif, idx) => (
                    <div key={idx} className="notif-item">
                      <p>
                        {notif.patientName} checkout {notif.drugName} x
                        {notif.quantity}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <nav>
          {user?.role === "pasien" && (
            <>
              <NavLink to="/dashboard/queue">Pengambilan Antrian</NavLink>
              <NavLink to="/dashboard/drugs">Pembelian Obat</NavLink>
            </>
          )}

          {user?.role === "doctor" && (
            <NavLink to="/dashboard/add-medical-record">
              Tambah Rekam Medis
            </NavLink>
          )}
        </nav>

        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-content">
        <Outlet />
      </div>

      <ToastContainer />
    </div>
  );
};

export default Dashboard;

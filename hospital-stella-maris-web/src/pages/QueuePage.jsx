import React, { useState, useEffect } from "react";
import axios from "axios";

const QueuePage = () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingQueue, setLoadingQueue] = useState(false);
  const [queue, setQueue] = useState(null);
  const [medicalRecords, setMedicalRecords] = useState([]);

  // Ambil daftar dokter
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/doctors", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctors(response.data.data);
      } catch (err) {
        console.error("Gagal mengambil dokter:", err.response?.data?.message || err.message);
      } finally {
        setLoadingDoctors(false);
      }
    };
    fetchDoctors();
  }, [token]);

  // Ambil antrian hari ini jika ada
  useEffect(() => {
    const fetchMyQueue = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/my-queue", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQueue(response.data);
      } catch (err) {
        setQueue(null);
      }
    };
    fetchMyQueue();
  }, [token]);


  const handleQueue = async () => {
    if (!selectedDoctor) return;
    setLoadingQueue(true);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/queue",
        { doctorId: selectedDoctor },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQueue(response.data.data);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal mengambil antrian");
    } finally {
      setLoadingQueue(false);
    }
  };

  const handleFinishQueue = async () => {
    if (!queue) return;
    setLoadingQueue(true);
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/queue/${queue.id}/finish`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQueue(null);
      setSelectedDoctor(doctors[0]?.id || "");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menyelesaikan antrian");
    } finally {
      setLoadingQueue(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Pengambilan Antrian</h2>

        {queue ? (
          <div style={{ textAlign: "center" }}>
            <p style={styles.queueNumber}>Nomor Antrian Anda:</p>
            <p style={styles.number}>{queue.numberQueue}</p>
            <button
              style={styles.button}
              onClick={handleFinishQueue}
              disabled={loadingQueue}
            >
              {loadingQueue ? "Memproses..." : "Selesai"}
            </button>
          </div>
        ) : (
          <>
            {loadingDoctors ? (
              <p>Memuat daftar dokter...</p>
            ) : (
              <select
                style={styles.select}
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
              >
                <option value="">Pilih dokter untuk layanan Anda...</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name}
                  </option>
                ))}
              </select>
            )}

            <button
              style={styles.button}
              onClick={handleQueue}
              disabled={loadingQueue || loadingDoctors}
            >
              {loadingQueue ? "Memproses..." : "Ambil Antrian"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "80vh",
    backgroundColor: "#f0f2f5",
    padding: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px 40px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: { marginBottom: "20px", color: "#333" },
  select: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s",
  },
  queueNumber: { fontSize: "16px", marginBottom: "10px", color: "#555" },
  number: { fontSize: "48px", fontWeight: "bold", marginBottom: "20px", color: "#4f46e5" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  th: {
    border: "1px solid #ddd",
    padding: "10px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  td: {
    border: "1px solid #ddd",
    padding: "8px",
    textAlign: "center",
  },
  row: {
    transition: "background-color 0.2s",
    cursor: "default",
  },
};

export default QueuePage;

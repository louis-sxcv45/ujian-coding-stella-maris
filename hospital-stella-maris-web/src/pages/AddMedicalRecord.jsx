import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddMedicalRecord = () => {
  const token = localStorage.getItem("token");
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    patientId: "",
    date: "",
    complaint: "",
    diagnosis: "",
    weight: "",
    height: "",
    bloodPressure: "",
    temperature: "",
    notes: "",
  });

  // Ambil daftar pasien
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/patients",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPatients(response.data.data);
      } catch (err) {
        console.error("Gagal mengambil pasien:", err);
      }
    };
    fetchPatients();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        weight: form.weight ? parseFloat(form.weight) : null,
        height: form.height ? parseFloat(form.height) : null,
        temperature: form.temperature ? parseFloat(form.temperature) : null,
      };

      await axios.post("http://127.0.0.1:8000/api/medical-records", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Rekam medis berhasil ditambahkan!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      setForm({
        patientId: "",
        date: "",
        complaint: "",
        diagnosis: "",
        weight: "",
        height: "",
        bloodPressure: "",
        temperature: "",
        notes: "",
      });
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Gagal menambahkan rekam medis",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Tambah Rekam Medis Pasien</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <label style={styles.label}>
              Pilih Pasien:
              <select
                name="patientId"
                value={form.patientId}
                onChange={handleChange}
                required
                style={styles.select}
              >
                <option value="">-- Pilih Pasien --</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label style={styles.label}>
              Tanggal:
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </label>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>
              Keluhan:
              <input
                type="text"
                name="complaint"
                value={form.complaint}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Diagnosa:
              <input
                type="text"
                name="diagnosis"
                value={form.diagnosis}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>
              Berat Badan (kg):
              <input
                type="number"
                step="0.1"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Tinggi Badan (cm):
              <input
                type="number"
                step="0.1"
                name="height"
                value={form.height}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>
              Tekanan Darah:
              <input
                type="text"
                name="bloodPressure"
                value={form.bloodPressure}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Suhu (°C):
              <input
                type="number"
                step="0.1"
                name="temperature"
                value={form.temperature}
                onChange={handleChange}
                style={styles.input}
              />
            </label>
          </div>

          <label style={styles.label}>
            Catatan:
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              style={styles.textarea}
            />
          </label>

          <button type="submit" style={styles.button}>
            Simpan Rekam Medis
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "700px",
  },
  title: {
    marginBottom: "20px",
    color: "#333",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  row: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    marginTop: "5px",
  },
  select: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    marginTop: "5px",
  },
  textarea: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    marginTop: "5px",
    minHeight: "80px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "10px",
    transition: "background-color 0.3s",
  },
};

export default AddMedicalRecord;

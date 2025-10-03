import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./DrugsPage.css";

const DrugsPage = () => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [drugs, setDrugs] = useState([]);
  const [selectedDrugId, setSelectedDrugId] = useState("");
  const [selectedDrug, setSelectedDrug] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // Format rupiah
  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 2,
    }).format(number);

  // Fetch semua obat
  useEffect(() => {
    const fetchDrugs = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/drugs", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Pastikan data unik berdasarkan id dan stok > 0
        const uniqueDrugs = Array.from(
          new Map(response.data.map((d) => [d.id, d])).values()
        ).filter((d) => d.quantity > 0);

        setDrugs(uniqueDrugs);
      } catch (err) {
        setMessage("Gagal mengambil data obat");
      }
    };

    fetchDrugs();
  }, [token]);

  // Fetch transaksi user
  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/my-transaction",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const bayarTransactions = response.data.data.filter(
        (t) => t.status === "bayar"
      );
      setTransactions(bayarTransactions);
    } catch (err) {
      console.log("Gagal mengambil transaksi");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Update selectedDrug & totalPrice saat pilih obat atau ubah quantity
  useEffect(() => {
    const drug = drugs.find((d) => d.id === parseInt(selectedDrugId));
    setSelectedDrug(drug || null);
    if (drug) {
      setTotalPrice(drug.price * quantity);
      // pastikan quantity tidak lebih dari stok
      if (quantity > drug.quantity) setQuantity(drug.quantity);
    } else {
      setTotalPrice(0);
      setQuantity(1);
    }
  }, [selectedDrugId, drugs, quantity]);

  const handleCheckout = async () => {
    if (!selectedDrug) return setMessage("Pilih obat terlebih dahulu");
    if (quantity < 1) return setMessage("Quantity minimal 1");

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/transaction",
        {
          userId: user.id,
          drugsId: selectedDrug.id,
          quantity: quantity,
          totalPrice: totalPrice,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        toast.success(
          `Checkout berhasil! Total bayar: ${formatRupiah(totalPrice)}`,
          {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          }
        );

        setSelectedDrugId("");
        setQuantity(1);
        fetchTransactions(); // refresh tabel transaksi
        // refresh daftar obat agar stok terbaru
        const updatedDrugs = drugs.map((d) =>
          d.id === selectedDrug.id
            ? { ...d, quantity: d.quantity - quantity }
            : d
        ).filter(d => d.quantity > 0);
        setDrugs(updatedDrugs);
      } else {
        setMessage("Gagal checkout");
      }
    } catch (err) {
      setMessage("Gagal checkout, periksa data atau koneksi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="drugs-panel">
      <h2>Pembelian Obat</h2>

      <div className="form-group">
        <label>Pilih Obat:</label>
        <select
          value={selectedDrugId}
          onChange={(e) => setSelectedDrugId(e.target.value)}
        >
          <option value="">-- Pilih Obat --</option>
          {drugs.map((drug) => (
            <option key={drug.id} value={drug.id}>
              {drug.drugName} (stok: {drug.quantity})
            </option>
          ))}
        </select>
      </div>

      {selectedDrug && (
        <div className="drug-details">
          <p>
            <strong>Obat yang dipilih:</strong> {selectedDrug.drugName}
          </p>

          <div className="form-group">
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max={selectedDrug.quantity}
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.min(parseInt(e.target.value), selectedDrug.quantity))
              }
            />
          </div>

          <p>
            Harga satuan: <strong>{formatRupiah(selectedDrug.price)}</strong>
          </p>
          <p>
            Total harga: <strong>{formatRupiah(totalPrice)}</strong>
          </p>
        </div>
      )}

      <button
        className="checkout-btn"
        onClick={handleCheckout}
        disabled={loading || !selectedDrug}
      >
        {loading ? "Memproses..." : "Checkout"}
      </button>

      {message && <p className="message">{message}</p>}

      {/* Tabel transaksi */}
      <h3 style={{ marginTop: "30px" }}>Transaksi Saya (Status Bayar)</h3>
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Nama Obat</th>
            <th>Quantity</th>
            <th>Total Harga</th>
            <th>Tanggal</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.drug?.drugName || "-"}</td>
                <td>{t.quantity}</td>
                <td>{formatRupiah(t.totalPrice)}</td>
                <td>{new Date(t.created_at).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                Belum ada transaksi
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <ToastContainer />
    </div>
  );
};

export default DrugsPage;

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function CheckoutStep2() {
  const navigate = useNavigate();

  // 🔥 TOKEN BASED AUTH
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ not logged in guard
  if (!token || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08101F] text-white">
        <h1 className="text-red-400 text-xl font-bold">
          Please Login First
        </h1>
      </div>
    );
  }

  const cartKey = `cart_${user.id}`;
  const cartItems =
    JSON.parse(localStorage.getItem(cartKey)) || [];

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = 1000;
  const total = subtotal + delivery;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    area: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = async () => {
    if (!form.name || !form.phone || !form.city || !form.area) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://step-checking-2xdq.vercel.app/api/orders/create",
        {
          name: form.name,
          phone: form.phone,
          city: form.city,
          area: form.area,
          items: cartItems,
          subtotal,
          delivery,
          total,
          token, // 🔥 optional backend verification
        }
      );

      if (res.data.success) {
        localStorage.removeItem(cartKey);
        navigate("/order-success");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Server Error"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08101F] text-white">

      <div className="bg-[#101B2D] p-8 rounded-2xl w-[400px]">

        <h1 className="text-2xl text-yellow-400 text-center mb-6">
          Shipping Details
        </h1>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full p-3 mb-3 bg-white/10 rounded"
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          className="w-full p-3 mb-3 bg-white/10 rounded"
        />

        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
          className="w-full p-3 mb-3 bg-white/10 rounded"
        />

        <input
          name="area"
          placeholder="Area"
          onChange={handleChange}
          className="w-full p-3 mb-3 bg-white/10 rounded"
        />

        {error && (
          <p className="text-red-400 mb-3">
            {error}
          </p>
        )}

        <button
          onClick={handleOrder}
          className="w-full py-3 bg-yellow-400 text-black rounded-xl font-bold"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

      </div>
    </div>
  );
}
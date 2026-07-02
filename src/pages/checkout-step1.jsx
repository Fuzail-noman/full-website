import { useNavigate } from "react-router";

export default function CheckoutStep1() {
  const navigate = useNavigate();

  // 🔥 TOKEN BASED AUTH
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ not logged in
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
  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = 1000;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08101F] text-white">

      <h1 className="text-3xl text-yellow-400 mb-6">
        Checkout Summary
      </h1>

      <div className="bg-white/10 p-6 rounded-xl w-[320px]">

        <p className="flex justify-between">
          <span>Subtotal</span>
          <span>Rs {subtotal}</span>
        </p>

        <p className="flex justify-between text-yellow-400 mt-3">
          <span>Delivery</span>
          <span>Rs {delivery}</span>
        </p>

        <hr className="my-4" />

        <p className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>Rs {total}</span>
        </p>

        <button
          onClick={() => navigate("/checkout-step2")}
          className="w-full mt-5 bg-yellow-400 text-black py-3 rounded-xl font-bold"
        >
          Continue
        </button>

      </div>
    </div>
  );
}
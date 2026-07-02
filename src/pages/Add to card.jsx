import { useEffect, useState } from "react";
import Navbar from "../Navbar/navbar";
import Footer from "../footer/footer";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const cartKey = user ? `cart_${user.id}` : null;

  useEffect(() => {
    if (!cartKey) return;

    const data = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(data);
  }, [cartKey]);

  // ✅ FIXED: single proper saveCart function
  const saveCart = (updated) => {
    setCart(updated);

    localStorage.setItem(cartKey, JSON.stringify(updated));

    // ✅ Navbar badge update trigger
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updated);
  };

  const decreaseQty = (id) => {
    let updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );

    updated = updated.filter((item) => item.quantity > 0);
    saveCart(updated);
  };

  const deleteItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const delivery = cart.length > 0 ? 1000 : 0;
  const grandTotal = subtotal + delivery;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#06142E] p-6 text-white">
        <h1 className="text-3xl font-bold mb-6">My Cart</h1>

        {/* EMPTY STATE */}
        {cart.length === 0 ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gray-400"
          >
            Your cart is empty
          </motion.p>
        ) : (
          <>
            {/* CART ITEMS */}
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white/10 p-4 rounded mb-3 flex justify-between items-center"
                >
                  <div>
                    <h2 className="font-semibold">
                      {item.name}
                    </h2>
                    <p className="text-yellow-400">
                      Rs {item.price}
                    </p>
                  </div>

                  {/* QTY */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 bg-red-500 rounded"
                    >
                      -
                    </button>

                    <motion.span
                      key={item.quantity}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                    >
                      {item.quantity}
                    </motion.span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 bg-green-500 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* PRICE */}
                  <div className="text-right">
                    <p className="text-yellow-400 font-bold">
                      Rs {item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-red-400 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* SUMMARY */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 bg-white/10 p-5 rounded"
            >
              <h2 className="text-xl font-bold mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>Rs {subtotal}</span>
              </div>

              <div className="flex justify-between mb-2">
                <span>Delivery</span>
                <span>Rs {delivery}</span>
              </div>

              <hr className="border-white/20 my-3" />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>Rs {grandTotal}</span>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  navigate("/checkout-step1")
                }
                className="w-full mt-4 bg-yellow-400 text-black py-3 font-bold rounded"
              >
                Checkout
              </motion.button>
            </motion.div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}
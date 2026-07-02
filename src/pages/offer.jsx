import Navbar from "../Navbar/navbar";
import Footer from "../footer/footer";
import { motion } from "framer-motion";
import { ShoppingCart, BadgePercent } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function Offer() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

const offers = [
  {
    id: 101,
    name: "Smart LED TV 55 Inch",
    oldPrice: 120000,
    price: 99999,
    discount: "17% OFF",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6",
  },
  {
    id: 102,
    name: "Double Door Refrigerator",
    oldPrice: 95000,
    price: 79999,
    discount: "16% OFF",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30",
  },
  {
    id: 103,
    name: "Automatic Washing Machine",
    oldPrice: 85000,
    price: 69999,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1",
  },
  {
    id: 104,
    name: "Microwave Oven",
    oldPrice: 30000,
    price: 23999,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078",
  },
  {
    id: 105,
    name: "Air Fryer",
    oldPrice: 18000,
    price: 13999,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1585515656973-4f0d4f65c3b1",
  },
  {
    id: 106,
    name: "Vacuum Cleaner",
    oldPrice: 25000,
    price: 19999,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001",
  },
  {
    id: 107,
    name: "Smart Air Conditioner",
    oldPrice: 140000,
    price: 119999,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
  },
  {
    id: 108,
    name: "Coffee Machine",
    oldPrice: 28000,
    price: 21999,
    discount: "21% OFF",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
  },
  {
    id: 109,
    name: "Electric Kettle",
    oldPrice: 9000,
    price: 6999,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86",
  },
  {
    id: 110,
    name: "Water Dispenser",
    oldPrice: 22000,
    price: 17999,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1",
  },
  {
    id: 111,
    name: "Smart Ceiling Fan",
    oldPrice: 18000,
    price: 14999,
    discount: "17% OFF",
    image: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4",
  },
  {
    id: 112,
    name: "Robot Vacuum",
    oldPrice: 70000,
    price: 58999,
    discount: "16% OFF",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
  },
];

  const addToCart = (product) => {
    const isLogged =
      localStorage.getItem("userLoggedIn") === "true";

    if (!isLogged) {
      navigate("/signin");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const cartKey = `cart_${user.id}`;

    let cart =
      JSON.parse(localStorage.getItem(cartKey)) || [];

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      exist.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    setMessage(`${product.name} Added To Cart ✅`);

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#06142E] px-8 py-20">

        <motion.h1
          initial={{ opacity: 0, y: -70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl text-center text-white font-bold mb-4"
        >
          🔥 Special Offers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .3 }}
          className="text-center text-gray-300 mb-14 text-lg"
        >
          Limited Time Discounts On Premium Furniture
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {offers.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                rotate: 1,
              }}
              transition={{
                duration: .5,
                delay: index * .15,
              }}
              viewport={{ once: true }}
              className="bg-white/5 rounded-3xl overflow-hidden border border-yellow-400/20 backdrop-blur-md"
            >

              <div className="relative overflow-hidden">

                <motion.img
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: .5 }}
                  src={item.image}
                  className="h-72 w-full object-cover"
                />

                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-2 rounded-full flex gap-2 items-center font-bold">
                  <BadgePercent size={18} />
                  {item.discount}
                </div>

              </div>

              <div className="p-6">

                <h2 className="text-white text-2xl font-bold">
                  {item.name}
                </h2>

                <div className="flex gap-3 items-center mt-3">

                  <span className="text-gray-400 line-through">
                    Rs {item.oldPrice}
                  </span>

                  <span className="text-yellow-400 text-2xl font-bold">
                    Rs {item.price}
                  </span>

                </div>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-6 w-full bg-yellow-400 hover:bg-yellow-300 transition py-3 rounded-2xl text-black font-bold flex justify-center gap-2"
                >
                  <ShoppingCart />
                  Add To Cart
                </button>

              </div>

            </motion.div>

          ))}

        </div>

        {message && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-xl"
          >
            {message}
          </motion.div>
        )}

      </div>

      <Footer />
    </>
  );
}
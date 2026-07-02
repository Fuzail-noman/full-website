import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import logo from "../assets/logo7.png";
import { Link, useLocation, useNavigate } from "react-router";

import { isLoggedIn, logout } from "../auth/auth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [auth, setAuth] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ check auth + cart count
  useEffect(() => {
    const checkAuth = () => {
      const logged = isLoggedIn();
      setAuth(logged);

      if (logged) {
        const user = JSON.parse(localStorage.getItem("user"));
        const cartKey = user ? `cart_${user.id}` : null;

        const cart =
          JSON.parse(localStorage.getItem(cartKey)) || [];

        const totalQty = cart.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        setCartCount(totalQty);
      } else {
        setCartCount(0);
      }
    };

    checkAuth();

    // ✅ when localStorage changes (login/logout in other tabs)
    window.addEventListener("storage", checkAuth);

    // ✅ custom event from AddToCart / Cart pages
    window.addEventListener("cartUpdated", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("cartUpdated", checkAuth);
    };
  }, []);

  // logout
  const handleLogout = () => {
    logout();
    setAuth(false);
    setMenuOpen(false);
    setCartCount(0);
    navigate("/signin");
  };

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "COLLECTION", path: "/collection" },
    { name: "OFFER", path: "/offer" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between px-6 md:px-16 py-4 bg-[#08101F] border-b border-yellow-700/20 relative z-50"
    >
      {/* LOGO */}
      <Link to="/">
        <motion.img
          whileHover={{ scale: 1.08 }}
          src={logo}
          className="w-24 cursor-pointer"
        />
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex gap-10 text-sm text-gray-200">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`transition ${
              location.pathname === item.path
                ? "text-yellow-400"
                : "hover:text-yellow-300"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden md:flex items-center gap-4">

        {!auth ? (
          <>
            <Link to="/signin">
              <button className="px-5 py-2 border border-yellow-400 text-yellow-400 rounded-full hover:bg-yellow-400 hover:text-black transition">
                Sign In
              </button>
            </Link>

            <Link to="/signup">
              <button className="px-5 py-2 bg-yellow-400 text-black rounded-full font-semibold">
                Sign Up
              </button>
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-500 text-white rounded-full"
          >
            Sign Out
          </button>
        )}

        {/* CART ICON WITH BADGE */}
        <Link to="/cart" className="relative">
          <ShoppingCart
            size={24}
            className="text-yellow-400 cursor-pointer"
          />

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {/* MOBILE */}
      <div className="md:hidden flex items-center gap-3">
        <Link to="/cart" className="relative">
          <ShoppingCart size={24} className="text-yellow-400" />

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </Link>

        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-[#08101F] flex flex-col items-center gap-5 py-8 md:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="text-white hover:text-yellow-400"
            >
              {item.name}
            </Link>
          ))}

          {!auth ? (
            <>
              <Link to="/signin" onClick={() => setMenuOpen(false)}>
                <button className="px-6 py-2 border border-yellow-400 text-yellow-400 rounded-full">
                  Sign In
                </button>
              </Link>

              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                <button className="px-6 py-2 bg-yellow-400 text-black rounded-full">
                  Sign Up
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-500 text-white rounded-full"
            >
              Sign Out
            </button>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
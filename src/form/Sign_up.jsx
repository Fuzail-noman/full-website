import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo2.png";
import { useNavigate, Link } from "react-router";

export default function Sign_up() {
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      form.password !==
      form.confirmPassword
    ) {
      return setMessage(
        "Passwords do not match"
      );
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "https://lumora-git-main-fuzail-s-projects2.vercel.app/api/auth/signup",
        {
          name: form.name,
          email: form.email,
          password: form.password,
        }
      );

      if (res.data.success) {
        setSuccess(true);
        setMessage(
          "Signup successful"
        );

        setTimeout(() => {
          navigate("/signin");
        }, 1500);
      } else {
        setMessage(
          res.data.message
        );
      }
    } catch (err) {
      setMessage(
        "Server Error"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B18] px-4">
      <motion.div className="w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/10">

          <img
            src={logo}
            className="h-20 mx-auto mb-6"
          />

          <h1 className="text-3xl text-white font-bold text-center">
            Create Account
          </h1>

          <p className="text-gray-400 text-center mb-6">
            Join Lumora Living
          </p>

          {message && (
            <p className="text-yellow-400 text-center mb-4">
              {message}
            </p>
          )}

          <AnimatePresence>
            {success && (
              <motion.div className="bg-green-500/10 text-green-300 p-3 rounded-xl mb-4 text-center">
                ✅ Account Created
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            />

            <button className="w-full py-3 bg-yellow-400 text-black rounded-xl font-bold">
              {loading
                ? "Creating..."
                : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6">
            Already have an account?

            <Link
              to="/signin"
              className="text-yellow-400 ml-2"
            >
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo2.png";
import { useNavigate, Link } from "react-router";
import { GoogleLogin } from "@react-oauth/google";

export default function Sign_in() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "https://step-checking-xpze.vercel.app/api/auth/login",
        form
      );

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        setSuccess(true);
        setMessage("Login Successful");

        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        setMessage(res.data.message);
      }
    } catch {
      setMessage("Server Error");
    }

    setLoading(false);
  };

  const handleGoogleSuccess = async (
    credentialResponse
  ) => {
    try {
      const res = await axios.post(
        "https://step-checking-xpze.vercel.app/api/auth/google",
        {
          credential:
            credentialResponse.credential,
        }
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.token
        );

        localStorage.setItem(
          "userLoggedIn",
          "true"
        );

        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        navigate("/");
      }
    } catch {
      setMessage("Google Login Failed");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050B18] flex items-center justify-center overflow-hidden px-4">

      <div className="absolute w-96 h-96 bg-yellow-500/20 blur-[120px] rounded-full top-0 left-0 animate-pulse" />
      <div className="absolute w-96 h-96 bg-yellow-400/20 blur-[120px] rounded-full bottom-0 right-0 animate-pulse" />

      <motion.div
        initial={{
          opacity: 0,
          y: 80,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8">

          <img
            src={logo}
            className="h-20 mx-auto mb-6"
          />

          <h1 className="text-3xl font-bold text-white text-center">
            Welcome Back
          </h1>

          <p className="text-center text-gray-400 mb-6">
            Sign in to continue
          </p>

          {message && (
            <p className="text-yellow-400 text-center mb-4">
              {message}
            </p>
          )}

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="bg-green-500/10 text-green-300 p-3 rounded-xl text-center mb-4"
              >
                ✅ Logged In
              </motion.div>
            )}
          </AnimatePresence>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white outline-none"
            />

            <div className="text-right">
              <Link
                to="/forgotpassword"
                className="text-yellow-400"
              >
                Forgot Password?
              </Link>
            </div>

            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold">
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-[1px] flex-1 bg-white/10"></div>

            <span className="text-gray-400 text-sm">
              OR
            </span>

            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={
                handleGoogleSuccess
              }
              onError={() =>
                setMessage(
                  "Google Login Failed"
                )
              }
            />
          </div>

          <p className="text-center text-gray-400 mt-6">
            Don't have an account?

            <Link
              to="/signup"
              className="text-yellow-400 ml-2"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
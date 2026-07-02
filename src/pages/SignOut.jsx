import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function SignOut() {
  const navigate = useNavigate();

  useEffect(() => {
   localStorage.removeItem('userLoggedIn');
    localStorage.removeItem("token");
    localStorage.removeItem("user");

   

    setTimeout(() => {
      navigate("/signin");
    }, 800);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B18] text-white">
      <h1 className="text-red-400 text-2xl font-bold">
        Logging out...
      </h1>
    </div>
  );
}
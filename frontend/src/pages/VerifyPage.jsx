import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function VerifyPage() {

  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const username =
    searchParams.get("username") || "";

  const [password, setPassword] =
    useState(" ");

  const handleVerify = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password,
        }
      );

      if (response.data.success) {

        navigate("/success");

      }

    } catch {

      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-8 rounded-xl shadow-xl w-[450px]">

        <h2 className="text-2xl font-bold text-center mb-6">

          Verify Login

        </h2>

        <input
          value={username}
          disabled
          className="border p-3 w-full mb-4 rounded"
        />

        <input
          type="text"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="border p-3 w-full mb-4 rounded"
        />

        <button
          onClick={handleVerify}
          className="bg-blue-600 text-white p-3 rounded w-full"
        >
          Verify Login
        </button>

      </div>

    </div>
  );
}
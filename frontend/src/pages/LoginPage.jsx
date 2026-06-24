import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import socket from "../socket";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [notification, setNotification] =
  useState("");

  useEffect(() => {
  socket.on("loginSuccess", (data) => {

    console.log(data);

    setNotification(
      `${data.username} logged in successfully`
    );

    setTimeout(() => {
      setNotification("");
    }, 5000);

  });

  return () => {
    socket.off("loginSuccess");
  };

}, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!username.trim()) {
      setMessage("Username is required");
      return;
    }

    if (!password.trim()) {
      setMessage("Password is required");
      return;
    }


    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password,
        }
      );

      setMessage(response.data.message);

    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded-xl shadow-xl w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-2">
          Microservices Login
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Event Driven Architecture Demo
        </p>

        {notification && (
            <div className="bg-green-100 border border-green-400 text-green-700 p-3 rounded mb-4">
                🔔 {notification}
            </div>
            )}

        <form onSubmit={handleLogin}>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              className="w-full border rounded-lg p-3"
              placeholder="Enter Username"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="text"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border rounded-lg p-3"
              placeholder="Enter Password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        {message && (
          <div
            className={`mt-4 text-center font-medium ${
              message.toLowerCase().includes("success")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {message}
          </div>
        )}

      </div>

    </div>
  );
}
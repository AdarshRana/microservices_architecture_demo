import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">

      <div className="bg-white shadow-xl rounded-xl p-10 text-center">

        <CheckCircle
          size={120}
          className="mx-auto text-green-500"
        />

        <h1 className="text-4xl font-bold mt-5">

          Login Verified

        </h1>

        <p className="mt-3 text-gray-600">

          Microservices Project Completed Successfully

        </p>

      </div>

    </div>
  );
}
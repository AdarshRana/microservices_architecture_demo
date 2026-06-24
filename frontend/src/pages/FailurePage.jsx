import { XCircle } from "lucide-react";

export default function FailurePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">

      <div className="bg-white shadow-xl rounded-xl p-10 text-center">

        <XCircle
          size={120}
          className="mx-auto text-red-500"
        />

        <h1 className="text-4xl font-bold mt-5">

          Verification Failed

        </h1>

        <p className="mt-3 text-gray-600">

          Invalid username or password

        </p>

      </div>

    </div>
  );
}
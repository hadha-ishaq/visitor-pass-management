import React, { useState } from "react";
import { useAuthContext, useLogin } from "../../hooks";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

const CheckoutForm = () => {
  const [passcode, setPasscode] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (passcode.trim() === "") {
      setError("Passcode is required");
      return;
    }
    try {
      setIsLoading(true);
      setSuccess(false);
      setError(null);
      const res = await fetch(`/api/passes/${passcode}/checkout`, {
        method: "PATCH",
        headers: {
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      if (json.success) {
        setIsLoading(false);
        setSuccess(true);
      } else {
        setIsLoading(false);
        setError(json.message);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  useEffect(() => {
    if (success) setPasscode("");
  }, [success]);

  const QrScanner = ({ onScan }) => {
    useEffect(() => {
      const scanner = new Html5QrcodeScanner("reader", { fps: 5, qrbox: 200 });
      scanner.render(onScan, (err) => {
        // console.warn("Scan error: ", err);
      });

      return () => {
        scanner
          .clear()
          .catch((err) => console.log("Scanner clear error: ", err));
      };
    }, [onScan]);
    return <div id="reader"></div>;
  };

  return (
    <div className="bg-white p-7 rounded-xl max-w-xl mx-auto my-10 shadow-md">
      <form
        className="my-5 flex flex-col gap-5"
        onSubmit={(e) => handleSubmit(e)}
      >
        <h2 className="text-3xl font-bold mb-5">Checkout Visitor</h2>
        <div className="flex flex-col gap-2">
          <QrScanner onScan={(decodedText) => setPasscode(decodedText)} />
          <label htmlFor="" className="text-sm font-medium">
            Visitor PassCode
          </label>
          <input
            type="text"
            className="border border-zinc-300 p-3 rounded-lg w-full focus:outline-zinc-700"
            onChange={(e) => setPasscode(e.target.value)}
            value={passcode}
          />
        </div>
        {error && (
          <div className="bg-red-100 text-red-500 font-medium text-lg p-3 rounded-lg border border-red-500">
            {error}
          </div>
        )}

        {!error && success && (
          <div className="bg-green-100 text-green-600 font-medium text-lg p-3 rounded-lg border border-green-600">
            Visitor checkedout successfully
          </div>
        )}

        <button
          disabled={isLoading}
          className="bg-zinc-700 text-white font-semibold text-lg rounded-2xl px-5 py-3 text-center duration-150 active:scale-95 cursor-pointer"
        >
          Checkout Now
        </button>
        {/* <Link to="/register" className="text-lg font-semibold mx-2 underline">
          Register as an Agency
        </Link> */}
      </form>
    </div>
  );
};

export default CheckoutForm;

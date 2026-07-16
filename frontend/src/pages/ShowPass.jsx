import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import EPass from "../components/EPass";

const ShowPass = () => {
  const { code } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPass = async (code) => {
      setLoading(true);
      try {
        const res = await fetch(`/api/passes/${code}`);
        const json = await res.json();
        if (!json.success) {
          setError(json.message);
        } else {
          setData(json.data);

          console.log("Data: ", json.data);
        }
        setLoading(false);
      } catch (err) {
        setLoading(false);
        setError(err.message);
      }
    };
    getPass(code);
  }, [code]);

  if (error)
    return <div className="text-red-500 text-xl text-center p-5 font-semibold italic">{error}</div>;

  return loading ? <p className="text-center text-xl font-semibold p-5">Loading...</p> : <EPass {...data} />;
};

export default ShowPass;

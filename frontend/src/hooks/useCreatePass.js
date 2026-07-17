import React, { useState } from "react";
import useAuthContext from "./useAuthContext";

const useCreatePass = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const { user } = useAuthContext();

  const createPass = async (visitorName, visitorEmail, hostId, scheduledCheckin) => {
    setError(null);
    setSuccess(false);

    try {
      setIsLoading(true);

      const passResponse = await fetch("/api/passes", {
        method: "POST",
        body: JSON.stringify({
          agencyId: user.agency._id,
          visitorName,
          visitorEmail,
          hostId,
          scheduledCheckin,
        }),
        headers: {
          "Content-Type": "application/json",
          "authorization": `Bearer ${user.token}`
        },
      });
      const json = await passResponse.json();

      if (!passResponse.ok) {
        setIsLoading(false);
        setError(json.message);
      }

      if (passResponse.ok) {
        setIsLoading(false);
        setSuccess(true);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  return { createPass, isLoading, error, success };
};

export default useCreatePass;

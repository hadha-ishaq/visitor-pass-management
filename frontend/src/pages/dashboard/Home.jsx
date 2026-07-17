import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useAuthContext } from "../../hooks";
import { CSVLink } from "react-csv";

const Home = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const res = await fetch("/api/dashboard", {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${user.token}`,
        },
      });
      const json = await res.json();
      setIsLoading(false);
      if (res.ok) {
        setData(json.data);
        console.log("Data: ", json.data);
      }
    };
    fetchData();
  }, [user]);

  return (
    <>
      <div className="flex gap-5 justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center justify-end gap-5">
          {data && (
            <CSVLink
              className="bg-zinc-500 px-3 py-2 rounded-sm shadow text-white text-sm font-medium"
              data={[data]}
              filename="dashboard.csv"
            >
              Export as CSV
            </CSVLink>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-4 gap-5 my-10`}>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">{data?.totalPasses ?? "-"}</div>
          <div className="text-sm font-semibold">Total Passes</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.totalEmployees ?? "-"}
          </div>
          <div className="text-sm font-semibold">Employees</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.totalFrontdesk ?? "-"}
          </div>
          <div className="text-sm font-semibold">Frontdesk/Security</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">{data?.totalVisitors ?? "-"}</div>
          <div className="text-sm font-semibold">Total Visitors</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.activeVisitors ?? "-"}
          </div>
          <div className="text-sm font-semibold">Active Visitors</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.scheduledVisitors ?? "-"}
          </div>
          <div className="text-sm font-semibold">Scheduled Visitors</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.frequentVisitors ?? "-"}
          </div>
          <div className="text-sm font-semibold">Frequesnt Visitors</div>
        </div>
        <div className="p-5 bg-white shadow-md rounded-lg text-center flex flex-col gap-3">
          <div className="text-5xl font-bold">
            {data?.cancelledPasses ?? "-"}
          </div>
          <div className="text-sm font-semibold">Cancelled Passes</div>
        </div>
      </div>
    </>
  );
};

export default Home;

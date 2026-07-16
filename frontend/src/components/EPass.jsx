import React from "react";

const EPass = ({
  agencyId,
  visitorName,
  visitorEmail,
  hostId,
  hostName,
  hostEmail,
  scheduledCheckin,
  passCode,
}) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 my-10 mx-auto w-lg">
      <div className="text-2xl font-bold text-center mb-7">
        {agencyId?.name}
      </div>
      <div className="size-30 bg-zinc-200 mx-auto my-5">
        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${passCode}`}
          alt="QR Code"
          className="size-full"
        />
      </div>
      <div className="grid grid-cols-2 gap-5 p-5 text-center border-dashed border-t border-b border-zinc-300">
        <div className="border-dashed border-r border-zinc-300">
          <div className="text-sm underline font-semibold italic mb-2">
            Visitor:
          </div>
          <div className="text-xl font-medium">{visitorName}</div>
          <div className="text-sm text-zinc-600">{visitorEmail}</div>
        </div>
        <div>
          <div className="text-sm underline font-semibold italic mb-2">
            Host:
          </div>
          <div className="text-xl font-medium">{hostId?.name}</div>
          <div className="text-sm text-zinc-600">{hostId?.email}</div>
        </div>
      </div>
      <div className="text-sm font-medium italic text-center p-3">
        Scheduled for: {new Date(scheduledCheckin).toLocaleString()}
      </div>
      <div className="p-5 text-xl text-center font-bold border-dashed border-t border-zinc-300">
        #{passCode}
      </div>
    </div>
  );
};

export default EPass;

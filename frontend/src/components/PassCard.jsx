import React from "react";

const PassCard = () => {
  return (
    <div className="bg-white max-w-xs text-center flex flex-col gap-2 rounded-2xl shadow-sm p-5">
      {/* <div className="border-b border-zinc-400 px-3 pb-3">
        <span className="text-xs font-semibold">Visitor Details</span>
        <ul type="none" className="mt-2 space-y-1 text-sm font-semibold text-zinc-800">
          <li>Mohd Ishaq</li>
          <li>hello@ishaq.in</li>
          <li>7579813595</li>
        </ul>
      </div> */}
      <ul type="none" className="space-y-2 text-lg font-medium text-zinc-800">
        <li>Visitor: Mohd Ishaq</li>
        <li>Email: hello@ishaq.in</li>
        <li>Host: Yusuf Iqbal</li>
      </ul>
      <div className="text-xl font-mono font-semibold italic border-t border-zinc-300 pt-2 mt-2">
        Code: PS-12343-12
      </div>
    </div>
  );
};

export default PassCard;

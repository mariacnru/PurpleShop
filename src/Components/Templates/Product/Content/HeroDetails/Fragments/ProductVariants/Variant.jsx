import React from 'react';

const Variant = ({ name, value }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-2 h-18 flex flex-col justify-between rounded-md w-full">
      <p className="text-xs text-zinc-200">{name}</p>
      <p className="text-xs font-medium text-zinc-100 line-clamp-2">{value}</p>
    </div>
  );
};

export default Variant;

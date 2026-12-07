
import React from "react";

const Title = ({ text }) => {
  return (
    <h2 className="text-base font-semibold leading-8 text-zinc-100 transition-colors duration-200 hover:text-purple-400 line-clamp-2">
      {text}
    </h2>
  );
};

export default Title;

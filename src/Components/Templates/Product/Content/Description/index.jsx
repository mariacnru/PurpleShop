import React, { useState } from 'react';
import { LONG_TEXT } from '../../../../../lib/constants';
import FullReadContainer from './Fragments/FullReadContainer';

const Description = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-5">
      <h4 className="border-r-2 border-purple-500 pr-3 text-lg font-bold text-zinc-100">
        توضیحات محصول
      </h4>

      <FullReadContainer isOpen={isOpen} onToggle={() => setIsOpen((prev) => !prev)}>
        <div className="text-justify text-sm font-normal leading-8 text-zinc-400">
          {LONG_TEXT}
          <br />
          <br />
          {LONG_TEXT}
          <br />
          <br />
          {LONG_TEXT}
        </div>
      </FullReadContainer>
    </div>
  );
};

export default Description;

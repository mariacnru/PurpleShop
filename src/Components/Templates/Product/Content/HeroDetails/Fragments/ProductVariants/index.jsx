import React from 'react';
import Variant from './Variant';
import { object } from 'zod';

const ProductVariants = ({ fields }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs font-black text-zinc-600">ویژگی‌ها:</p>

      <div className="grid grid-cols-3 gap-1.5">
        {Object.entries(fields || {}).map((item, index) => (
          <Variant key={index} name={item[0]} value={item[1]} />
        ))}

        {/* {Object.entries(fields || {}).map(([name, value], index) => (
          <Variant key={index} name={name} value={value} />
        ))} */}
      </div>
    </div>
  );
};

export default ProductVariants;

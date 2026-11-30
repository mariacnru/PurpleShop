import React from 'react';

const Header = ({setIsOpnen}) => {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-2">
      <div>
        <h3 className="font-semibold text-zinc-100">فرم ویرایش اطلاعات محصول</h3>
      </div>

      <button
        type="button"
        onClick={() => setIsOpnen(false)}
        aria-label="بستن"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-2xl text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
      >
        ×
      </button>
    </div>
  );
};

export default Header;

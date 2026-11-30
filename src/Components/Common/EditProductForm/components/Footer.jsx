import React from 'react';

const Footer = ({ setIsOpnen, handleSubmit, isSubmitting = false }) => {
  return (
    <div className="flex shrink-0 justify-end gap-3 border-t border-zinc-800 bg-zinc-900/80 px-6 py-4">
      <button
        type="button"
        disabled={isSubmitting}
        onClick={() => setIsOpnen(false)}
        className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        انصراف
      </button>

      <button
        type="button"
        disabled={isSubmitting}
        onClick={handleSubmit}
        className="rounded-lg border border-purple-400/20 bg-purple-500/15 px-5 py-2 text-sm font-medium text-purple-300 transition hover:bg-purple-500/25 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? 'در حال ذخیره...' : 'ذخیره اطلاعات فرم'}
      </button>
    </div>
  );
};

export default Footer;

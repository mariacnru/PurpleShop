import React, { useContext, useState } from 'react';
import { TbMessageCircle, TbSend, TbStarFilled } from 'react-icons/tb';
import { toast } from 'sonner';
import useCommentForm from '../../../../../../lib/Hooks/useCommentForm ';
import authContext from './../../../../../../context/authContext';
import { useLocation, useNavigate } from 'react-router';

const CreateComment = ({ productID }) => {
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useContext(authContext);

  const { submit, isSubmitting, error } = useCommentForm(productID, () => {
    toast.success('نظر شما با موفقیت ثبت شد');
    setContent('');
    setRating(0);
  });

  const handleSubmit = async () => {
    if (!user) {
      toast.error('برای ثبت کامنت باید لاگین کنید', {
        action: {
          label: 'ورود به حساب',
          onClick: () => navigate(`/auth?redirect=${encodeURIComponent(location.pathname)}`),
        },
      });
      return;
    }

    if (!content.trim()) {
      toast.error('متن نظر را وارد کنید');
      return;
    }

    if (rating === 0) {
      toast.error('امتیاز را انتخاب کنید');
      return;
    }

    await submit({
      content,
      rating,
    });
  };

  return (
    <div className="col-span-3 h-max space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 lg:sticky lg:top-5">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <TbMessageCircle className="text-lg text-purple-400" />

          <h3 className="text-sm font-bold text-zinc-100">ثبت دیدگاه</h3>
        </div>

        <p className="text-[11px] leading-6 text-zinc-500">
          نظرت رو درباره این محصول با ما به اشتراک بذار.
        </p>
      </div>

      {/* Product ID */}
      <div className="space-y-2">
        <label htmlFor="comment-product-id" className="text-xs text-zinc-400">
          شناسه محصول
        </label>

        <input
          value={productID || ''}
          id="comment-product-id"
          readOnly
          dir="ltr"
          placeholder="productID"
          className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 text-left text-sm text-zinc-300 outline-none"
        />
      </div>

      {/* Star Rating */}
      <div className="space-y-3">
        <p className="text-xs text-zinc-400">امتیاز شما به این محصول</p>

        <div className="flex items-center gap-1.5">
          <span className="mr-2 text-xs text-zinc-500">
            {rating ? `${rating} از 5` : 'انتخاب امتیاز'}
          </span>

          {Array.from({ length: 5 }).map((_, index) => {
            const star = index + 1;
            const isActive = star <= (hoverRating || rating);

            return (
              <button
                key={star}
                type="button"
                aria-label={`${star} از 5 ستاره`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <TbStarFilled size={23} className={isActive ? 'text-amber-400' : 'text-zinc-700'} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Comment */}
      <div className="space-y-2">
        <label htmlFor="comment-content" className="text-xs text-zinc-400">
          متن دیدگاه
        </label>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          name="comment-content"
          id="comment-content"
          placeholder="دیدگاه خود را بنویسید..."
          className="h-32 w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-sm leading-7 text-zinc-200 placeholder:text-zinc-600 outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10"
        />
      </div>

      {/* Error */}
      {error && <p className="text-xs leading-6 text-red-400">{error}</p>}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting}
        type="button"
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-purple-600 text-sm font-semibold text-white shadow-lg shadow-purple-950/20 transition-all hover:bg-purple-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <TbSend size={17} />

        {isSubmitting ? 'در حال ثبت...' : 'ثبت دیدگاه'}
      </button>
    </div>
  );
};

export default CreateComment;

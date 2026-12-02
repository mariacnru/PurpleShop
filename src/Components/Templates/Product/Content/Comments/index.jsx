import Comment from '../../../../Common/Cards/Comment';
import AiOverview from './Fragments/AiOverview';
import CreateComment from './Fragments/CreateComment';
import { useProductComments } from './../../../../../lib/Hooks/useProductComments';
import { useEffect, useRef } from 'react';

const ProductComments = ({ product }) => {
  const { comments, isLoading, isLoadingMore, error, hasNextPage, LoadMoreComments } =
    useProductComments(product?._id);

  const observerRef = useRef(null);

  useEffect(() => {
    const element = observerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting && hasNextPage && !isLoadingMore) {
          LoadMoreComments();
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isLoadingMore, hasNextPage]);

  return (
    <section id="product-comments" className="space-y-8">
      <h4 className="text-lg text-zinc-700 font-black">نظرات کاربران</h4>
      <AiOverview />

      <div id="comments-container" className="grid grid-cols-8 *:w-full gap-5 *:p-4">
        {/* New Comment */}
        <CreateComment productID={product?._id} />

        <div className="col-span-5 ">
          {/* All Comments */}
          <div id="comments-content" className="pt-0! space-y-5">
            {comments.map((comment) => (
              <Comment key={comment._id} {...comment} />
            ))}
          </div>

          <div ref={observerRef}>
            {isLoadingMore && (
              <div className="mt-5 w-fit flex items-center justify-end px-3 py-1.5 bg-zinc-800 text-xs flex-center gap-2 rounded-md text-white border border-purple-500/40">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <p className="">درحال دریافت کامنت های بیشتر</p>
              </div>
            )}
          </div>

          {!hasNextPage && comments.length > 0 && (
            <div className="mt-5 w-fit flex items-center justify-end px-3 py-1.5 bg-zinc-800 text-xs flex-center gap-2 rounded-md text-white border border-purple-500/40">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <p className="">همه کامنت ها نمایش داده شدند</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductComments;

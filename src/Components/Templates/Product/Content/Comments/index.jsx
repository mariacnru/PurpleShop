import Comment from '../../../../Common/Cards/Comment';
import AiOverview from './Fragments/AiOverview';
import CreateComment from './Fragments/CreateComment';

const ProductComments = ({ product }) => {
  console.log(product);
  
  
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
            {Array.from({ length: 3 }).map((i, comment) => (
              <Comment key={i} {...comment} />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-end">
            <button className="px-3 py-1.5 bg-zinc-800 text-xs flex-center gap-1 rounded-md text-white">
              بارگذاری بیشتر
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductComments;

const ProductCard = ({ product, inCart, onAddToCart }) => {
  const { image, title, price, category, rating } = product;

  return (
    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">

      {/* Already-in-cart alert */}
      {inCart && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center gap-2">
          <span className="text-amber-500">⚠️</span>
          <p className="text-xs font-medium text-amber-700">
            Item already added to the cart
          </p>
        </div>
      )}

      {/* Product Image */}
      <div className="p-6 flex items-center justify-center bg-gray-50 h-52">
        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-contain mix-blend-multiply"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
          {category}
        </span>

        <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 flex-1">
          {title}
        </h2>

        {/* Stars */}
        <div className="flex items-center gap-1 text-amber-400 text-xs">
          {"★".repeat(Math.round(rating?.rate ?? 0))}
          {"☆".repeat(5 - Math.round(rating?.rate ?? 0))}
          <span className="text-gray-400 ml-1">({rating?.count})</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-lg font-bold text-gray-900">
            ${price.toFixed(2)}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            disabled={inCart}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              inCart
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {inCart ? "✓ Added" : "+ Add to Cart"}
          </button>
        </div>
      </div>

    </article>
  );
};

export default ProductCard;
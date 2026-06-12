import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import CartModal from "./components/CartModal";
import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";

function App() {
  const { products, loading, error } = useProducts();
  const { cartItems, addToCart, removeFromCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar
        cartCount={cartItems.length}
        onCartOpen={() => setIsCartOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
          <p className="text-gray-500 mt-1">
            {!loading && !error ? `${products.length} products available` : "Loading..."}
          </p>
        </div>

        <ProductGrid
          products={products}
          cartItems={cartItems}
          onAddToCart={addToCart}
          loading={loading}
          error={error}
        />
      </main>

      {isCartOpen && (
        <CartModal
          cartItems={cartItems}
          onClose={() => setIsCartOpen(false)}
          onRemoveFromCart={removeFromCart}
        />
      )}

    </div>
  );
}

export default App;
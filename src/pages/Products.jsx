const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$99",
    image: "https://via.placeholder.com/220",
  },
  {
    id: 2,
    name: "Smartwatch",
    price: "$149",
    image: "https://via.placeholder.com/220",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: "$79",
    image: "https://via.placeholder.com/220",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: "$59",
    image: "https://via.placeholder.com/220",
  },
];

function Products() {
  return (
    <div className="page">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

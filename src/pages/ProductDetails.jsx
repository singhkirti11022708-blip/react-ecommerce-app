import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="250"
      />

      <h2>₹ {product.price}</h2>

      <p>{product.description}</p>

      <p>
        <b>Category:</b> {product.category}
      </p>

      <p>
        <b>Brand:</b> {product.brand}
      </p>

      <p>
        <b>Rating:</b> ⭐ {product.rating}
      </p>
    </div>
  );
}

export default ProductDetails;
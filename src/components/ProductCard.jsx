import { useNavigate } from "react-router-dom";
import "./ProductCard.css";
import { serverurl } from "../services/serverUrl";

function ProductCard(props) {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <img
        src={`${serverurl.replace("/api", "")}/uploads/${props.image}`}
        alt={props.name}
      />

      <h3>{props.name}</h3>

      <p>Price: ₹{props.price}</p>

      <button
        onClick={() => navigate(`/product-details/${props.id}`)}
      >
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
import { useNavigate } from "react-router-dom";

const PayNowButton = () => {
  const navigate = useNavigate();

  const handlePayNow = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  return <button onClick={handlePayNow}>Pay Now</button>;
};

export default PayNowButton;


import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import api from "../../services/api";
import Loader from "../../components/Loader";
import Alert from "../../components/Alert";

function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const verificationStarted = useRef(false);

  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (verificationStarted.current) {
      return;
    }

    verificationStarted.current = true;
    const verifyPayment = async () => {
      const reference = searchParams.get("reference");

      if (!reference) {
        setMessage("No payment reference was received.");
        setStatus("failed");
        return;
      }

      try {
        const response = await api.post("/paystack/verify", {
          reference
        });

        setOrder(response.data.order);
        setMessage(response.data.message);
        setStatus("success");
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Unable to verify your payment."
        );
        setStatus("failed");
      }
    };

    verifyPayment();
  }, [searchParams]);

  if (status === "verifying") {
    return <Loader message="Verifying your payment..." />;
  }

  return (
    <div className="payment-callback-page">
      {status === "success" ? (
        <>
          <h1>Payment Successful!</h1>
          <p>{message}</p>

          {order && (
            <p>
              Order ID: {order._id}
            </p>
          )}

          <Link to="/">
            Return to Events
          </Link>
        </>
      ) : (
        <>
          <h1>Payment Verification</h1>
          <Alert type="error" message={message} />

          <Link to="/">
            Return to Events
          </Link>
        </>
      )}
    </div>
  );
}

export default PaymentCallback;

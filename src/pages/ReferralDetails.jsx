import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../utils/api";
import "./ReferralDetails.css";

function ReferralDetails() {
  const { id } = useParams();

  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReferral();
  }, []);

  const fetchReferral = async () => {
    try {
      const response = await api.get("/referrals");

      const foundReferral =
        response.data.data.referrals.find(
          (item) => item.id.toString() === id
        );

      setReferral(foundReferral);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!referral) {
    return (
      <>
        <Navbar />
        <div className="details-container">
          <h2>Referral not found</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="details-container">
        <Link className="back-link" to="/">
          ← Back to dashboard
        </Link>

        <h1>Referral Details</h1>

        <p className="details-subtitle">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="details-header">
            <h2>{referral.name}</h2>

            <span className="service-badge">
              {referral.serviceName}
            </span>
          </div>

          <div className="details-row">
            <span>REFERRAL ID</span>
            <strong>{referral.id}</strong>
          </div>

          <div className="details-row">
            <span>NAME</span>
            <strong>{referral.name}</strong>
          </div>

          <div className="details-row">
            <span>SERVICE NAME</span>
            <strong>{referral.serviceName}</strong>
          </div>

          <div className="details-row">
            <span>DATE</span>
            <strong>
              {referral.date.replaceAll("-", "/")}
            </strong>
          </div>

          <div className="details-row">
            <span>PROFIT</span>
            <strong>
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(referral.profit)}
            </strong>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ReferralDetails;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async (
    searchText = "",
    sortOrder = "desc"
  ) => {
    try {
      const response = await api.get(
        `/referrals?search=${searchText}&sort=${sortOrder}`
      );

      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);
    setCurrentPage(1);

    fetchDashboard(value, sort);
  };

  const handleSort = (e) => {
    const value = e.target.value;

    setSort(value);
    setCurrentPage(1);

    fetchDashboard(search, value);
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied");
  };

  if (!data) {
    return <h2>Loading...</h2>;
  }

  const referrals = data.referrals || [];

  const itemsPerPage = 10;

  const totalPages = Math.ceil(
    referrals.length / itemsPerPage
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const currentReferrals =
    referrals.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1>Referral Dashboard</h1>

        <p className="subtitle">
          Track your referrals, earnings, and partner activity in one place.
        </p>

        {/* Overview */}

        <section className="card-section">
          <h3>Overview</h3>

          <div className="overview-grid">
            {data.metrics.map((item) => (
              <div
                className="metric-card"
                key={item.id}
              >
                <h2>{item.value}</h2>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Service Summary */}

        <section className="card-section">
          <h3>Service summary</h3>

          <div className="service-grid">
            <div>
              <span>SERVICE</span>
              <h4>{data.serviceSummary.service}</h4>
            </div>

            <div>
              <span>YOUR REFERRALS</span>
              <h4>
                {data.serviceSummary.yourReferrals}
              </h4>
            </div>

            <div>
              <span>ACTIVE REFERRALS</span>
              <h4>
                {
                  data.serviceSummary
                    .activeReferrals
                }
              </h4>
            </div>

            <div>
              <span>TOTAL REF. EARNINGS</span>
              <h4>
                {
                  data.serviceSummary
                    .totalRefEarnings
                }
              </h4>
            </div>
          </div>
        </section>

        {/* Share */}

        <section className="card-section">
          <h3>
            Refer friends and earn more
          </h3>

          <div className="share-grid">
            <div>
              <label>
                Your Referral Link
              </label>

              <div className="copy-row">
                <input
                  readOnly
                  value={data.referral.link}
                />

                <button
                  onClick={() =>
                    copyText(
                      data.referral.link
                    )
                  }
                >
                  Copy
                </button>
              </div>
            </div>

            <div>
              <label>
                Your Referral Code
              </label>

              <div className="copy-row">
                <input
                  readOnly
                  value={data.referral.code}
                />

                <button
                  onClick={() =>
                    copyText(
                      data.referral.code
                    )
                  }
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Referrals */}

        <section className="card-section referrals-section">
          <h3>All referrals</h3>

          <div className="table-controls">
            <input
              type="text"
              placeholder="Name or service..."
              value={search}
              onChange={handleSearch}
            />

            <select
              value={sort}
              onChange={handleSort}
            >
              
              <option value="desc">
                Newest first
              </option>

              <option value="asc">
                Oldest first
              </option>
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
              </tr>
            </thead>

            <tbody>
              {currentReferrals.map(
                (item) => (
                  <tr
                    key={item.id}
                    onClick={() =>
                      navigate(
                        `/referral/${item.id}`
                      )
                    }
                    style={{
                      cursor: "pointer",
                    }}
                  >
                    <td>{item.name}</td>
                    <td>
                      {item.serviceName}
                    </td>
                    <td>
                      {item.date.replaceAll(
                        "-",
                        "/"
                      )}
                    </td>
                    <td>
                      {new Intl.NumberFormat(
                        "en-US",
                        {
                          style:
                            "currency",
                          currency:
                            "USD",
                          maximumFractionDigits: 0,
                        }
                      ).format(
                        item.profit
                      )}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>

          <div className="pagination">
            <button
              disabled={
                currentPage === 1
              }
              onClick={() =>
                setCurrentPage(
                  currentPage - 1
                )
              }
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => (
                <button
                  key={index + 1}
                  className={
                    currentPage ===
                    index + 1
                      ? "active-page"
                      : ""
                  }
                  onClick={() =>
                    setCurrentPage(
                      index + 1
                    )
                  }
                >
                  {index + 1}
                </button>
              )
            )}

            <button
              disabled={
                currentPage ===
                totalPages
              }
              onClick={() =>
                setCurrentPage(
                  currentPage + 1
                )
              }
            >
              Next
            </button>
          </div>

          <p className="entries-text">
            Showing {startIndex + 1}–
            {Math.min(
              startIndex +
                itemsPerPage,
              referrals.length
            )}{" "}
            of {referrals.length} entries
          </p>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Dashboard;
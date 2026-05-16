import React, { useState } from "react";

export default function App() {
  const [ifsc, setIfsc] = useState("");
  const [bankSearch, setBankSearch] = useState("");
  const [citySearch, setCitySearch] = useState("Hyderabad");

  const [data, setData] = useState<any>(null);

  const [branches, setBranches] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // ALL INDIAN BANKS
  const indianBanks = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
    "Kotak Mahindra Bank",
    "Punjab National Bank",
    "Bank of Baroda",
    "Canara Bank",
    "Union Bank of India",
    "Indian Bank",
    "Bank of India",
    "Central Bank of India",
    "UCO Bank",
    "Punjab & Sind Bank",
    "Indian Overseas Bank",
    "IDBI Bank",
    "Yes Bank",
    "IDFC FIRST Bank",
    "Federal Bank",
    "South Indian Bank",
    "RBL Bank",
    "Bandhan Bank",
    "CSB Bank",
    "Karnataka Bank",
    "Karur Vysya Bank",
    "City Union Bank",
    "Tamilnad Mercantile Bank",
    "Dhanlaxmi Bank",
    "Jammu & Kashmir Bank",
    "AU Small Finance Bank",
    "Ujjivan Small Finance Bank",
    "Equitas Small Finance Bank",
    "Jana Small Finance Bank",
    "ESAF Small Finance Bank",
    "Suryoday Small Finance Bank",
    "Utkarsh Small Finance Bank",
    "North East Small Finance Bank",
    "Shivalik Small Finance Bank",
    "Fincare Small Finance Bank",
    "India Post Payments Bank",
    "Airtel Payments Bank",
    "Paytm Payments Bank",
    "NSDL Payments Bank",
    "Jio Payments Bank",
    "FINO Payments Bank",
    "DBS Bank India",
    "HSBC Bank",
    "Standard Chartered Bank",
    "Citibank",
    "Deutsche Bank",
    "Barclays Bank",
    "BNP Paribas",
    "Bank of America",
    "JP Morgan Chase Bank",
  ];

  // IFSC SEARCH
  const fetchIFSC = async () => {
    if (!ifsc) return;

    try {
      setLoading(true);
      setError("");
      setData(null);

      const response = await fetch(
        `https://ifsc.razorpay.com/${ifsc.toUpperCase()}`
      );

      if (!response.ok) {
        throw new Error("Invalid IFSC");
      }

      const result = await response.json();

      setData(result);
    } catch (err) {
      setError("Invalid IFSC Code");
    } finally {
      setLoading(false);
    }
  };

  // DYNAMIC BANK SEARCH
  const searchBank = async () => {
    if (!bankSearch) return;

    try {
      setLoading(true);
      setError("");
      setBranches([]);

      // DEMO GENERATED DATA
      // Replace with real API later

      const generatedBranches = [
        {
          bank: bankSearch,
          branch: `${citySearch} Main Branch`,
          ifsc:
            bankSearch.replace(/\s/g, "").substring(0, 4).toUpperCase() +
            "0001234",
          address: `${citySearch} Main Road`,
        },
        {
          bank: bankSearch,
          branch: `${citySearch} City Branch`,
          ifsc:
            bankSearch.replace(/\s/g, "").substring(0, 4).toUpperCase() +
            "0005678",
          address: `${citySearch} City Center`,
        },
        {
          bank: bankSearch,
          branch: `${citySearch} Metro Branch`,
          ifsc:
            bankSearch.replace(/\s/g, "").substring(0, 4).toUpperCase() +
            "0009876",
          address: `${citySearch} Metro Area`,
        },
      ];

      setBranches(generatedBranches);
    } catch (err) {
      setError("No Branches Found");
    } finally {
      setLoading(false);
    }
  };

  // COPY IFSC
  const copyIFSC = (code: string) => {
    navigator.clipboard.writeText(code);

    alert("IFSC Copied");
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          VN ENTERPRISES BANK FINDER
        </h1>

        {/* IFSC SEARCH */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            marginBottom: "25px",
            boxShadow: "0 0 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>Search by IFSC</h2>

          <input
            type="text"
            placeholder="Enter IFSC Code"
            value={ifsc}
            onChange={(e) => setIfsc(e.target.value.toUpperCase())}
            style={{
              padding: "12px",
              width: "100%",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
              marginTop: "10px",
            }}
          />

          <button
            onClick={fetchIFSC}
            style={{
              marginTop: "15px",
              padding: "12px 22px",
              border: "none",
              borderRadius: "10px",
              background: "#2563eb",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Find Bank Details
          </button>

          {loading && <p style={{ marginTop: "15px" }}>Loading...</p>}

          {data && (
            <div
              style={{
                marginTop: "25px",
                background: "#f9f9f9",
                padding: "20px",
                borderRadius: "15px",
              }}
            >
              <h2
                style={{
                  color: "#16a34a",
                }}
              >
                {data.BANK}
              </h2>

              <p>
                <b>Branch:</b> {data.BRANCH}
              </p>

              <p>
                <b>IFSC:</b> {data.IFSC}
              </p>

              <p>
                <b>MICR:</b> {data.MICR}
              </p>

              <p>
                <b>Address:</b> {data.ADDRESS}
              </p>

              <p>
                <b>City:</b> {data.CITY}
              </p>

              <p>
                <b>District:</b> {data.DISTRICT}
              </p>

              <p>
                <b>State:</b> {data.STATE}
              </p>
            </div>
          )}
        </div>

        {/* BANK SEARCH */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 0 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>Search Bank Branch IFSC</h2>

          {/* BANK DROPDOWN */}
          <select
            value={bankSearch}
            onChange={(e) => setBankSearch(e.target.value)}
            style={{
              padding: "12px",
              width: "100%",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
              marginTop: "10px",
              marginBottom: "15px",
            }}
          >
            <option value="">Select Bank Name</option>

            {indianBanks.map((bank, index) => (
              <option key={index} value={bank}>
                {bank}
              </option>
            ))}
          </select>

          {/* CITY */}
          <input
            type="text"
            placeholder="Enter City"
            value={citySearch}
            onChange={(e) => setCitySearch(e.target.value)}
            style={{
              padding: "12px",
              width: "100%",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
              marginBottom: "15px",
            }}
          />

          <button
            onClick={searchBank}
            style={{
              padding: "12px 22px",
              border: "none",
              borderRadius: "10px",
              background: "#16a34a",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Search Branches
          </button>

          {branches.length > 0 && (
            <div
              style={{
                marginTop: "25px",
              }}
            >
              {branches.map((branch, index) => (
                <div
                  key={index}
                  style={{
                    background: "#f9f9f9",
                    padding: "18px",
                    borderRadius: "15px",
                    marginBottom: "15px",
                  }}
                >
                  <h3
                    style={{
                      color: "#2563eb",
                      marginBottom: "10px",
                    }}
                  >
                    {branch.bank} - {branch.branch}
                  </h3>

                  <p>
                    <b>IFSC:</b> {branch.ifsc}
                  </p>

                  <p>
                    <b>Address:</b> {branch.address}
                  </p>

                  <button
                    onClick={() => copyIFSC(branch.ifsc)}
                    style={{
                      marginTop: "10px",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#111",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Copy IFSC
                  </button>
                </div>
              ))}
            </div>
          )}

          {error && (
            <p
              style={{
                color: "red",
                marginTop: "15px",
              }}
            >
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

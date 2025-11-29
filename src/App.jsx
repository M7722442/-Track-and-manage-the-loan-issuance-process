import { useState } from "react";
import "./index.css";

export default function App() {
  const [loans, setLoans] = useState([]);
  const [form, setForm] = useState({
    borrowerName: "",
    amount: "",
    rate: "",
    term: "",
  });

  const [statusUpdate, setStatusUpdate] = useState({ id: "", status: "" });

  const addLoan = (e) => {
    e.preventDefault();
    const newLoan = {
      id: loans.length + 1,
      borrowerName: form.borrowerName,
      amount: Number(form.amount),
      rate: Number(form.rate),
      term: Number(form.term),
      status: "Pending",
      createdAt: new Date().toLocaleDateString(),
    };

    setLoans([...loans, newLoan]);
    setForm({ borrowerName: "", amount: "", rate: "", term: "" });
  };

  const updateStatus = () => {
    setLoans(
      loans.map((loan) =>
        loan.id === Number(statusUpdate.id)
          ? { ...loan, status: statusUpdate.status }
          : loan
      )
    );
  };

  return (
    <div className="container">
      <h1>Loan Issuance Tracking System</h1>

      <div className="card">
        <h2>Apply for Loan</h2>
        <form onSubmit={addLoan}>
          <input
            placeholder="Borrower Name"
            value={form.borrowerName}
            onChange={(e) => setForm({ ...form, borrowerName: e.target.value })}
            required
          />
          <input
            placeholder="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <input
            placeholder="Interest Rate %"
            type="number"
            value={form.rate}
            onChange={(e) => setForm({ ...form, rate: e.target.value })}
            required
          />
          <input
            placeholder="Term (months)"
            type="number"
            value={form.term}
            onChange={(e) => setForm({ ...form, term: e.target.value })}
            required
          />
          <button type="submit">Submit Application</button>
        </form>
      </div>

      <div className="card">
        <h2>Update Loan Status</h2>
        <input
          placeholder="Loan ID"
          value={statusUpdate.id}
          onChange={(e) => setStatusUpdate({ ...statusUpdate, id: e.target.value })}
        />
        <select
          onChange={(e) =>
            setStatusUpdate({ ...statusUpdate, status: e.target.value })
          }
        >
          <option value="">Select Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
        </select>
        <button onClick={updateStatus}>Update</button>
      </div>

      <div className="card">
        <h2>Loan Dashboard</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Borrower</th>
              <th>Amount</th>
              <th>Rate</th>
              <th>Term</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.id}</td>
                <td>{loan.borrowerName}</td>
                <td>{loan.amount}</td>
                <td>{loan.rate}%</td>
                <td>{loan.term} months</td>
                <td>{loan.createdAt}</td>
                <td>{loan.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

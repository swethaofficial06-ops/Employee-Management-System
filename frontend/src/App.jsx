import { useEffect, useState } from "react";
import "./App.css";
// ANIMATED NUMBER COUNTER
function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 1200;
    let startTime = null;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(target * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return <>{count}</>;
}
import Login from "./pages/Login";
import Register from "./pages/Register";

import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "./services/api";

function App() {

  // CURRENT USER
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  // EMPLOYEE STATES
  const [employees, setEmployees] = useState([]);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [activeEmployees, setActiveEmployees] = useState(0);
  const [inactiveEmployees, setInactiveEmployees] = useState(0);
  const activePercentage =
  totalEmployees > 0
    ? Math.round((activeEmployees / totalEmployees) * 100)
    : 0;

  // SEARCH
  const [search, setSearch] = useState("");

  // PAGINATION
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // SORTING
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  // FILTERS
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");

  // UI STATES
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  // ADMIN CHECK
  const isAdmin =
    currentUser?.role?.toLowerCase() === "admin";

  // EMPTY FORM
  const emptyForm = {
    name: "",
    email: "",
    department: "",
    position: "",
    status: "Active"
  };

  const [form, setForm] = useState(emptyForm);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setCurrentUser(null);
    setEmployees([]);
    setTotalEmployees(0);
    setActiveEmployees(0);
    setInactiveEmployees(0);
    setLoading(true);
    setShowForm(false);
  };

  // LOAD EMPLOYEES
  const loadEmployees = async () => {
    try {
      setLoading(true);

      const response = await getEmployees({
        search,
        department,
        status,
        page,
        limit: 5,
        sortBy,
        order
      });

      const data = response.data;

      setEmployees(data.employees || []);
      setTotalEmployees(data.totalEmployees || 0);
      setActiveEmployees(data.activeEmployees || 0);
      setInactiveEmployees(data.inactiveEmployees || 0);
      setTotalPages(Math.max(1, data.totalPages || 1));

      setError("");

    } catch (err) {
      console.error("Employee Loading Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to connect to backend server."
      );

    } finally {
      setLoading(false);
    }
  };

  // LOAD DATA AFTER LOGIN / FILTER CHANGE
  useEffect(() => {
    if (currentUser) {
      loadEmployees();
    }
  }, [
    currentUser,
    page,
    search,
    department,
    status,
    sortBy,
    order
  ]);

  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  // ADD / UPDATE EMPLOYEE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAdmin) {
      alert("Only Admin can manage employees.");
      return;
    }

    try {
      if (editId) {
        await updateEmployee(editId, form);
        alert("Employee updated successfully!");
      } else {
        await addEmployee(form);
        alert("Employee added successfully!");
      }

      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      setPage(1);

      await loadEmployees();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Something went wrong."
      );
    }
  };

  // EDIT EMPLOYEE
  const handleEdit = (employee) => {
    if (!isAdmin) return;

    setForm({
      name: employee.name || "",
      email: employee.email || "",
      department: employee.department || "",
      position: employee.position || "",
      status: employee.status || "Active"
    });

    setEditId(employee._id);
    setShowForm(true);
  };

  // DELETE EMPLOYEE
  const handleDelete = async (id) => {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      await deleteEmployee(id);

      alert("Employee deleted successfully!");

      await loadEmployees();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete employee."
      );
    }
  };

  // SEARCH EMPLOYEES
  const filteredEmployees = employees;

  // LOGIN / REGISTER
  if (!currentUser) {
    return showRegister ? (
      <Register
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={(user) => {
          setCurrentUser(user);
          setShowRegister(false);
        }}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
  <div className="app">

    {/* BACKGROUND ANIMATIONS */}
    <div className="extra-pink-background">
      <span className="pink-orb orb-one"></span>
      <span className="pink-orb orb-two"></span>
      <span className="pink-orb orb-three"></span>
      <span className="pink-orb orb-four"></span>
      <span className="pink-ring ring-one"></span>
      <span className="pink-ring ring-two"></span>
      <span className="pink-light light-one"></span>
      <span className="pink-light light-two"></span>
      <span className="pink-light light-three"></span>
    </div>


      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">E</div>

          <div>
            <h2>EMS</h2>
            <span>Management System</span>
          </div>
        </div>

        <p className="menu-label">MENU</p>

        <div className="menu-item active">
          <span>▦</span> Dashboard
        </div>

        <div className="menu-item">
          <span>♙</span> Employees
        </div>

        <div className="sidebar-bottom">

          <div className="profile">

            <div className="avatar">
              {currentUser.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div>
              <strong>{currentUser.name || "User"}</strong>
              <span>{isAdmin ? "Admin" : "User"}</span>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="dashboard-bg-animation">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>

        <header className="topbar">

          <div>
            <h1>Dashboard Overview</h1>
            <p>
              Welcome back! Here's what's happening in your organization.
            </p>
          </div>

          <div className="topbar-right">
            <span className="admin-badge">
              {isAdmin ? "Admin" : "User"}
            </span>
          </div>

        </header>

        {/* STATISTICS */}
        <section className="stats-grid">
          <section className="activity-progress-card">
  <div className="progress-info">
    <h2>Employee Activity</h2>
    <p>Active employee performance overview</p>
  </div>

  <div className="progress-ring-wrapper">
    <svg className="progress-ring" viewBox="0 0 140 140">
      <circle
        className="progress-ring-bg"
        cx="70"
        cy="70"
        r="58"
      />

      <circle
        className="progress-ring-fill"
        cx="70"
        cy="70"
        r="58"
        style={{
          strokeDasharray: 364.42,
          strokeDashoffset:
            364.42 - (364.42 * activePercentage) / 100,
        }}
      />
    </svg>

    <div className="progress-ring-text">
      <strong>{activePercentage}%</strong>
      <span>Active</span>
    </div>
  </div>

  <div className="progress-details">
    <div>
      <span className="progress-dot active-dot"></span>
      Active: {activeEmployees}
    </div>

    <div>
      <span className="progress-dot inactive-dot"></span>
      Inactive: {inactiveEmployees}
    </div>
  </div>
</section>

          <div className="stat-card total-card">
            <div className="stat-top">
              <span>Total Employees</span>
              <div className="stat-icon">♙</div>
            </div>

            <h2>
  <AnimatedCounter value={totalEmployees} />
</h2>
            <p>Registered employees</p>
          </div>

          <div className="stat-card active-card">
            <div className="stat-top">
              <span>Active Employees</span>
              <div className="stat-icon">✓</div>
            </div>

            <h2>
  <AnimatedCounter value={activeEmployees} />
</h2>
            <p>Currently active</p>
          </div>

          <div className="stat-card inactive-card">
            <div className="stat-top">
              <span>Inactive Employees</span>
              <div className="stat-icon">◷</div>
            </div>

            <h2>
  <AnimatedCounter value={inactiveEmployees} />
</h2>
            <p>Currently inactive</p>
          </div>

        </section>

        {/* EMPLOYEE DIRECTORY */}
        <section className="employee-section">

          <div className="section-header">

            <div>
              <h2>Employee Directory</h2>

              <p>
                {isAdmin
                  ? "View and manage all your employees"
                  : "View all registered employees"}
              </p>
            </div>

            {isAdmin && (
              <button
                className="save-btn"
                onClick={() => {
                  setEditId(null);
                  setForm(emptyForm);
                  setShowForm(true);
                }}
              >
                + Add Employee
              </button>
            )}

          </div>

          {/* SEARCH */}
          <div className="search-wrapper">

            <span>⌕</span>

            <input
              className="search-box"
              type="text"
              placeholder="Search by name, email, department..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />

          </div>

          {/* FILTERS AND SORTING */}
          <div className="sorting-wrapper">

            {/* DEPARTMENT FILTER */}
            <select
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Departments</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
            </select>

            {/* STATUS FILTER */}
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* SORT BY */}
            <label>Sort By:</label>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="createdAt">Latest</option>
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="department">Department</option>
              <option value="position">Position</option>
              <option value="status">Status</option>
            </select>

            {/* SORT ORDER */}
            <select
              value={order}
              onChange={(e) => {
                setOrder(e.target.value);
                setPage(1);
              }}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>

          </div>

          {/* EMPLOYEE TABLE */}
          {loading ? (
            <p className="message">
              Loading employees...
            </p>
          ) : error ? (
            <p className="error-message">
              {error}
            </p>
          ) : (

            <div className="table-container">

              <table className="employee-table">

                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMAIL ADDRESS</th>
                    <th>DEPARTMENT</th>
                    <th>POSITION</th>
                    <th>STATUS</th>

                    {isAdmin && <th>ACTIONS</th>}
                  </tr>
                </thead>

                <tbody>

                  {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((employee) => (

                      <tr key={employee._id}>

                        <td>
                          <div className="employee-name">

                            <div className="employee-avatar">
                              {employee.name?.charAt(0).toUpperCase() || "E"}
                            </div>

                            <strong>
                              {employee.name || "N/A"}
                            </strong>

                          </div>
                        </td>

                        <td>{employee.email || "N/A"}</td>
                        <td>{employee.department || "N/A"}</td>
                        <td>{employee.position || "N/A"}</td>

                        <td>
                          <span
                            className={`status-badge ${(employee.status || "Active").toLowerCase()}`}
                          >
                            {employee.status || "Active"}
                          </span>
                        </td>

                        {isAdmin && (
                          <td>
                            <div className="action-buttons">

                              <button
                                className="edit-btn"
                                onClick={() => handleEdit(employee)}
                              >
                                Edit
                              </button>

                              <button
                                className="delete-btn"
                                onClick={() => handleDelete(employee._id)}
                              >
                                Delete
                              </button>

                            </div>
                          </td>
                        )}

                      </tr>

                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={isAdmin ? 6 : 5}
                        className="empty-message"
                      >
                        No employees found
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

              {/* PAGINATION */}
              <div className="pagination">

                <button
                  disabled={page === 1}
                  onClick={() => setPage((previous) => previous - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {page} of {totalPages}
                </span>

                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((previous) => previous + 1)}
                >
                  Next
                </button>

              </div>

            </div>
          )}

        </section>

        {/* ADMIN ONLY FORM */}
        {isAdmin && showForm && (

          <div className="modal-overlay">

            <div className="modal">

              <div className="modal-header">

                <div>
                  <h2>
                    {editId
                      ? "Edit Employee"
                      : "Add New Employee"}
                  </h2>

                  <p>
                    Enter the employee details below.
                  </p>
                </div>

                <button
                  className="close-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditId(null);
                    setForm(emptyForm);
                  }}
                >
                  ×
                </button>

              </div>

              <form onSubmit={handleSubmit}>

                <label>Full Name</label>

                <input
                  name="name"
                  placeholder="Enter employee name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <label>Email Address</label>

                <input
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <label>Department</label>

                <input
                  name="department"
                  placeholder="Enter department"
                  value={form.department}
                  onChange={handleChange}
                  required
                />

                <label>Position</label>

                <input
                  name="position"
                  placeholder="Enter position"
                  value={form.position}
                  onChange={handleChange}
                  required
                />

                <label>Employment Status</label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <div className="modal-actions">

                  <button
                    className="cancel-btn"
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditId(null);
                      setForm(emptyForm);
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    className="save-btn"
                    type="submit"
                  >
                    {editId
                      ? "Update Employee"
                      : "Save Employee"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/jobs";

const STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [jobLink, setJobLink] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch applications");
      }

      setJobs(await response.json());
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = async (e) => {
    e.preventDefault();

    if (!company.trim() || !role.trim()) {
      alert("Please enter company name and job role.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company,
          role,
          status,
          jobLink,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add application");
      }

      setCompany("");
      setRole("");
      setStatus("Applied");
      setJobLink("");
      setNotes("");

      await fetchJobs();
      alert("Application added successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const editJob = async (job) => {
    const updatedCompany = prompt("Company name:", job.company);

    if (updatedCompany === null) return;

    const updatedRole = prompt("Job role:", job.role);

    if (updatedRole === null) return;

    const updatedStatus = prompt(
      "Status (Applied, Interview, Selected, Rejected):",
      job.status
    );

    if (updatedStatus === null) return;

    if (
      !updatedCompany.trim() ||
      !updatedRole.trim() ||
      !STATUSES.includes(updatedStatus)
    ) {
      alert("Please enter valid details.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${job._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: updatedCompany,
          role: updatedRole,
          status: updatedStatus,
          jobLink: job.jobLink,
          notes: job.notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update application");
      }

      await fetchJobs();
      alert("Application updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete application");
      }

      await fetchJobs();
      alert("Application deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filter === "All" || job.status === filter;

    return matchesSearch && matchesStatus;
  });

  const renderDashboard = () => (
    <>
      <h1>Job Application Dashboard</h1>
      <p>Track your job applications in one place.</p>

      <div className="stats">
        <div className="card">
          <h3>Total Applications</h3>
          <h2>{jobs.length}</h2>
        </div>

        <div className="card">
          <h3>Applied</h3>
          <h2>{jobs.filter((job) => job.status === "Applied").length}</h2>
        </div>

        <div className="card">
          <h3>Interviews</h3>
          <h2>{jobs.filter((job) => job.status === "Interview").length}</h2>
        </div>

        <div className="card">
          <h3>Selected</h3>
          <h2>{jobs.filter((job) => job.status === "Selected").length}</h2>
        </div>
      </div>

      <div className="content">
        <h2>Add Job Application</h2>

        <form onSubmit={addJob}>
          <input
            type="text"
            placeholder="Company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Job role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <input
            type="url"
            placeholder="Job application link (optional)"
            value={jobLink}
            onChange={(e) => setJobLink(e.target.value)}
          />

          <input
            type="text"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Application"}
          </button>
        </form>
      </div>
    </>
  );

  const renderApplications = () => (
    <>
      <h1>My Applications</h1>
      <p>Manage and track all your job applications.</p>

      <div className="content">
        <div className="filters">
          <input
            type="text"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>

            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {filteredJobs.length === 0 ? (
          <p>No matching applications found.</p>
        ) : (
          filteredJobs.map((job) => (
            <div className="job-item" key={job._id}>
              <div>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
                <span>{job.status}</span>

                <p>
                  Applied on:{" "}
                  {new Date(job.applicationDate).toLocaleDateString()}
                </p>

                {job.jobLink && (
                  <p>
                    <a
                      href={job.jobLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Job
                    </a>
                  </p>
                )}

                {job.notes && <p>Notes: {job.notes}</p>}
              </div>

              <div className="job-actions">
                <button onClick={() => editJob(job)}>Edit</button>

                <button onClick={() => deleteJob(job._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <h1>Settings</h1>
      <p>Application information and available options.</p>

      <div className="content">
        <h2>Application Settings</h2>

        <p>
          <strong>Application Name:</strong> JobTrack
        </p>

        <p>
          <strong>Version:</strong> 1.0.0
        </p>

        <p>
          <strong>Backend API:</strong> {API_URL}
        </p>

        <p>
          <strong>Total Applications:</strong> {jobs.length}
        </p>

        <h3>Available Application Statuses</h3>

        <ul>
          {STATUSES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>About JobTrack</h3>

        <p>
          JobTrack helps you organize, manage and track your job
          applications in one place.
        </p>
      </div>
    </>
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>JobTrack</h2>

        <p
          className={activePage === "Dashboard" ? "active" : ""}
          onClick={() => setActivePage("Dashboard")}
        >
          Dashboard
        </p>

        <p
          className={activePage === "My Applications" ? "active" : ""}
          onClick={() => setActivePage("My Applications")}
        >
          My Applications
        </p>

        <p
          className={activePage === "Settings" ? "active" : ""}
          onClick={() => setActivePage("Settings")}
        >
          Settings
        </p>
      </aside>

      <main className="main">
        {activePage === "Dashboard" && renderDashboard()}
        {activePage === "My Applications" && renderApplications()}
        {activePage === "Settings" && renderSettings()}
      </main>
    </div>
  );
}

export default App;

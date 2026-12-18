
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/jobs";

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

  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch jobs");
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
      alert("Please enter company and job role.");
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

      if (!response.ok) throw new Error("Failed to add application");

      setCompany("");
      setRole("");
      setStatus("Applied");
      setJobLink("");
      setNotes("");
      await fetchJobs();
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

    const validStatuses = ["Applied", "Interview", "Selected", "Rejected"];

    const updatedStatus = prompt(
      "Status (Applied, Interview, Selected, Rejected):",
      job.status
    );
    if (updatedStatus === null) return;

    if (
      !updatedCompany.trim() ||
      !updatedRole.trim() ||
      !validStatuses.includes(updatedStatus)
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

      if (!response.ok) throw new Error("Failed to update application");

      await fetchJobs();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete application");

      await fetchJobs();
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

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>JobTrack</h2>
        <p>Dashboard</p>
        <p>My Applications</p>
        <p>Settings</p>
      </aside>

      <main className="main">
        <h1>Job Application Dashboard</h1>
        <p>Track your job applications in one place.</p>

        <div className="stats">
          <div className="card">
            <h3>Total Applications</h3>
            <h2>{jobs.length}</h2>
          </div>
          <div className="card">
            <h3>Applied</h3>
            <h2>{jobs.filter(j => j.status === "Applied").length}</h2>
          </div>
          <div className="card">
            <h3>Interviews</h3>
            <h2>{jobs.filter(j => j.status === "Interview").length}</h2>
          </div>
          <div className="card">
            <h3>Selected</h3>
            <h2>{jobs.filter(j => j.status === "Selected").length}</h2>
          </div>
        </div>

        <div className="content">
          <h2>Add Job Application</h2>

          <form onSubmit={addJob}>
            <input
              placeholder="Company name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <input
              placeholder="Job role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <input
              type="url"
              placeholder="Job application link (optional)"
              value={jobLink}
              onChange={(e) => setJobLink(e.target.value)}
            />

            <input
              placeholder="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Application"}
            </button>
          </form>
        </div>

        <div className="content">
          <h2>My Applications</h2>

          <div className="filters">
            <input
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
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
                      <a href={job.jobLink} target="_blank" rel="noreferrer">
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
      </main>
    </div>
  );
}

export default App;

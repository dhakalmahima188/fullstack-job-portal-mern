import React, { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";

const CompanyDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const { auth } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const jobsPerPage = 5;

  const fetchJobs = async (page = 1) => {
    const response = await api.get(
      `/dashboard/company-jobs?page=${page}&limit=${jobsPerPage}`,
      {
        headers: { Authorization: auth.token },
      }
    );
    setJobs(response.data.jobs);
    setTotalPages(response.data.totalPages);
    setCurrentPage(page);
  };

  const handleAddJob = async () => {
    await api.post("/jobs", formData, {
      headers: { Authorization: auth.token },
    });
    setFormData({ title: "", description: "", location: "" });
    fetchJobs();
    alert("Job Added");
  };

  const handleEditClick = (job) => {
    setFormData({
      title: job.title,
      description: job.description,
      location: job.location,
    });
    setIsEditing(true);
    setEditingJobId(job.id);
  };

  const handleUpdateJob = async () => {
    await api.put(`/jobs/${editingJobId}`, formData, {
      headers: { Authorization: auth.token },
    });
    setIsEditing(false);
    setEditingJobId(null);
    setFormData({ title: "", description: "", location: "" });
    fetchJobs(currentPage); // Fetch the current page again after update
    alert("Job Updated");
  };

  const handleDeleteJob = async (id) => {
    await api.delete(`/jobs/${id}`, { headers: { Authorization: auth.token } });
    fetchJobs(currentPage); // Fetch the current page again after deletion
    alert("Job Deleted");
  };

  const fetchApplications = async () => {
    console.log(
      "Authtoken",
      auth,
      auth?.token,
      localStorage.getItem("authToken")
    );
    const response = await api.get("/dashboard/company-applications", {
      headers: { Authorization: auth?.token },
    });
    setApplications(response.data);
  };

  useEffect(() => {
    fetchApplications();
    fetchJobs();
  }, []);

  const handlePageChange = (page) => {
    fetchJobs(page);
  };
  const handleApproval = async (applicationId, status) => {
    console.log("Application Status Change", applicationId, status);
    try {
      await api.post(
        `/jobs/status/${applicationId}`, // Matches backend route
        { status },
        { headers: { Authorization: auth?.token } }
      );

      fetchApplications();
      alert(`Application ${status} successfully.`);
    } catch (error) {
      console.error("Error updating application status:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to update application status.";
      alert(errorMessage);
    }
  };

  return (
    <div>
      <h2>My Jobs</h2>
      <div>
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Location"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
        />
        {isEditing ? (
          <button onClick={handleUpdateJob}>Update Job</button>
        ) : (
          <button onClick={handleAddJob}>Add Job</button>
        )}
      </div>

      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <button onClick={() => handleEditClick(job)}>Update</button>
            <button onClick={() => handleDeleteJob(job.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div>
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>
          {" "}
          Page {currentPage} of {totalPages}{" "}
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <h2>Applications</h2>
      <ul>
        {applications.map((application) => (
          <li key={application.id}>
            {application.jobTitle} : {application.status} :{" "}
            {application.appliedAt} : applicant - {application.applicantId}
            <button onClick={() => handleApproval(application.id, "accepted")}>
              Accept
            </button>
            <button onClick={() => handleApproval(application.id, "rejected")}>
              Reject
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompanyDashboard;

import React, { useEffect, useState } from 'react';
import api from '../api';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchJobs = async (page) => {
    const response = await api.get(`/api/jobs?page=${page}&limit=10`);
    setJobs(response.data.jobs);
    setCurrentPage(response.data.currentPage);
    setTotalPages(response.data.totalPages);
  };

  useEffect(() => {
    fetchJobs(currentPage);
  }, [currentPage]);

  return (
    <div>
      <h2>Job Listings</h2>
      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
          </li>
        ))}
      </ul>
      <div>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
      </div>
    </div>
  );
};

export default JobList; 

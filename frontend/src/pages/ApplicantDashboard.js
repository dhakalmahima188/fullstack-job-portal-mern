import React, { useEffect, useState, useContext } from 'react'
import { api } from '../api'
import { AuthContext } from '../context/AuthContext'
import moment from 'moment'

const ApplicantDashboard = () => {
  const [jobs, setJobs] = useState([])

  const { auth } = useContext(AuthContext)

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [applications, setApplications] = useState([])
  const jobsPerPage = 5

  const fetchJobs = async (page = 1) => {
    const response = await api.get(
      `/applicants/allJobs?page=${page}&limit=${jobsPerPage}`,
      {
        headers: { Authorization: auth.token }
      }
    )
    setJobs(response.data.jobs)
    setTotalPages(response.data.totalPages)
    setCurrentPage(page)
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handlePageChange = page => {
    fetchJobs(page)
  }

  return (
    <div>
      <h2>Jobs available </h2>

      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <button
              onClick={() => {
                setApplications([
                  ...applications,
                  { id: job.id, title: job.title, status: 'Applied',appliedAt : moment().format('MMMM Do YYYY, h:mm:ss a') }
                ])
              }}
            >
              Apply
            </button>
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
          {' '}
          Page {currentPage} of {totalPages}{' '}
        </span>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <h2>My Applications</h2>
      <ul>
        {applications.map(application => (
          <li key={application.id}>
            <p>{application.title} : {application.status} : {application.appliedAt}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ApplicantDashboard

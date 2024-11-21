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
  const jobsPerPage = 20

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

  const getApplications = async () => {
    const response = await api.get(`/applicants/appliedApplications`, {
      headers: { Authorization: auth.token }
    })
    console.log("Response from Apllications",response, response.data)
    setApplications(response.data)
  }
  const applyJob = async applicationObject => {
    console.log('Applying Job', auth.token, applicationObject)
    const response = await api.post(`/applicants/applyJob`, applicationObject, {
      headers: { Authorization: auth.token }
    })

    if (response.status) {
      getApplications()
    }
    // setApplications(response.data.applications)
  }

  useEffect(() => {
    fetchJobs()
    getApplications()
  }, [])

  useEffect(() => {
    console.log('Applications', applications)
  }, [applications])
  const handlePageChange = page => {
    fetchJobs(page)
  }

  const groupedJobs = jobs.reduce((acc, job) => {
    if (!acc[job.companyId]) acc[job.companyId] = []
    acc[job.companyId].push(job)
    return acc
  }, {})

  return (
    <div>
      <h2>Jobs available </h2>

      <div
        style={{
          border: '1px solid #ccc',
          padding: '1rem'
        }}
      >
        {Object.entries(groupedJobs).map(([companyId, jobs]) => (
          <div key={companyId}>
            <h2>Company {companyId}:</h2>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '1rem',
                marginBottom: '1rem'
              }}
            >
              {jobs &&
                jobs.map(job => (
                  <div key={job.id}>
                    <h3>{job.title}</h3>

                    <button
                      onClick={() => {
                        applyJob({
                          id: job.id,
                          title: job.title,
                          status: 'pending',
                          appliedAt: moment().format('MMMM Do YYYY, h:mm:ss a'),
                          publishedBy: job.companyId,
                            applicantId: auth.user.id,
                            
                        })
                      }}
                    >
                      Apply
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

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
        {applications &&
          applications.map(application => (
            <li key={application.id}>
              <p>
                {application.jobTitle} : {application.status} :{' '}
                {application.appliedAt} : company - {application.publishedBy}
              </p>
            </li>
          ))}
      </ul>
    </div>
  )
}

export default ApplicantDashboard

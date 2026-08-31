import { useEffect, useState } from "react";


function JobTracker({ user }) {

    const [jobs, setJobs] =
        useState([]);


    const [form, setForm] = useState({

        company: "",

        role: "",

        applied_date: "",

        status: "Applied",

        interview_date: "",

        salary: "",

        job_link: ""

    });


    const loadJobs = async () => {

        const response = await fetch(
            `http://localhost:5000/jobs/${user.id}`
        );

        const data = await response.json();

        setJobs(data);

    };


    useEffect(() => {

        loadJobs();

    }, [user.id]);


    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };


    const addJob = async (e) => {

        e.preventDefault();


        try {

            const response = await fetch(
                "http://localhost:5000/jobs",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        user_id: user.id,

                        ...form

                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                alert(data.message);

                return;

            }


            setForm({

                company: "",

                role: "",

                applied_date: "",

                status: "Applied",

                interview_date: "",

                salary: "",

                job_link: ""

            });


            loadJobs();


        } catch {

            alert(
                "Cannot connect to backend."
            );

        }

    };


    const deleteJob = async (id) => {

        await fetch(
            `http://localhost:5000/jobs/${id}`,
            {
                method: "DELETE"
            }
        );

        loadJobs();

    };


    return (

        <div className="section">

            <h1 className="page-title">
                💼 Job Application Tracker
            </h1>


            <form
                className="job-form"
                onSubmit={addJob}
            >

                <input
                    name="company"
                    placeholder="Company"
                    value={form.company}
                    onChange={handleChange}
                    required
                />


                <input
                    name="role"
                    placeholder="Job Role"
                    value={form.role}
                    onChange={handleChange}
                    required
                />


                <input
                    name="applied_date"
                    type="date"
                    value={form.applied_date}
                    onChange={handleChange}
                    required
                />


                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >

                    <option>
                        Applied
                    </option>

                    <option>
                        Shortlisted
                    </option>

                    <option>
                        Interview
                    </option>

                    <option>
                        Selected
                    </option>

                    <option>
                        Rejected
                    </option>

                </select>


                <input
                    name="interview_date"
                    type="date"
                    value={form.interview_date}
                    onChange={handleChange}
                />


                <input
                    name="salary"
                    placeholder="Salary"
                    value={form.salary}
                    onChange={handleChange}
                />


                <input
                    name="job_link"
                    placeholder="Job Link"
                    value={form.job_link}
                    onChange={handleChange}
                />


                <button type="submit">
                    Add Application
                </button>

            </form>


            <div className="jobs">

                {jobs.length === 0 && (

                    <div className="empty">

                        No job applications yet.

                    </div>

                )}


                {jobs.map((job) => (

                    <div
                        className="job-card"
                        key={job.id}
                    >

                        <div>

                            <h2>
                                {job.company}
                            </h2>

                            <p>
                                {job.role}
                            </p>

                            <p>
                                Applied:
                                {" "}
                                {job.applied_date}
                            </p>

                            {job.salary && (

                                <p>
                                    Salary:
                                    {" "}
                                    {job.salary}
                                </p>

                            )}

                            {job.interview_date && (

                                <p>
                                    Interview:
                                    {" "}
                                    {job.interview_date}
                                </p>

                            )}

                        </div>


                        <div className="job-actions">

                            <span className="job-status">

                                {job.status}

                            </span>


                            {job.job_link && (

                                <a
                                    href={job.job_link}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View Job
                                </a>

                            )}


                            <button
                                className="delete-btn"
                                onClick={() =>
                                    deleteJob(job.id)
                                }
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}


export default JobTracker;
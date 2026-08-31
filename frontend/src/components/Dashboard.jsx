import { useEffect, useState } from "react";


function Dashboard({ user }) {

    const [stats, setStats] = useState({

        skills: 0,

        jobs: 0,

        interviews: 0,

        selected: 0

    });


    useEffect(() => {

        fetch(
            `http://localhost:5000/dashboard/${user.id}`
        )

            .then((response) =>
                response.json()
            )

            .then((data) =>
                setStats(data)
            )

            .catch(() => {});

    }, [user.id]);


    return (

        <div className="section">

            <div className="hero">

                <div>

                    <h1>
                        Build Your Career Smarter 🚀
                    </h1>

                    <p>
                        Analyze your skills, identify gaps,
                        follow your roadmap and track jobs.
                    </p>

                </div>

            </div>


            <h2 className="page-title">
                Career Dashboard
            </h2>


            <div className="cards">

                <div className="card">

                    <span className="card-icon">
                        🧠
                    </span>

                    <h3>
                        My Skills
                    </h3>

                    <h2>
                        {stats.skills}
                    </h2>

                </div>


                <div className="card">

                    <span className="card-icon">
                        💼
                    </span>

                    <h3>
                        Applications
                    </h3>

                    <h2>
                        {stats.jobs}
                    </h2>

                </div>


                <div className="card">

                    <span className="card-icon">
                        🎤
                    </span>

                    <h3>
                        Interviews
                    </h3>

                    <h2>
                        {stats.interviews}
                    </h2>

                </div>


                <div className="card">

                    <span className="card-icon">
                        🏆
                    </span>

                    <h3>
                        Selected
                    </h3>

                    <h2>
                        {stats.selected}
                    </h2>

                </div>

            </div>


            <div className="info-grid">

                <div className="info-box">

                    <h2>
                        🎯 Your Target
                    </h2>

                    <p>
                        {user.target_role ||
                            "Choose a target role"}
                    </p>

                </div>


                <div className="info-box">

                    <h2>
                        🎓 Education
                    </h2>

                    <p>
                        {user.education ||
                            "Education not added"}
                    </p>

                </div>

            </div>


            <div className="feature-box">

                <h2>
                    What can you do?
                </h2>

                <div className="features">

                    <div>
                        <strong>
                            🔍 Skill Gap
                        </strong>

                        <p>
                            Compare your skills with
                            industry requirements.
                        </p>
                    </div>


                    <div>
                        <strong>
                            📚 Roadmap
                        </strong>

                        <p>
                            Get a personalized learning plan.
                        </p>
                    </div>


                    <div>
                        <strong>
                            💼 Job Tracker
                        </strong>

                        <p>
                            Track applications and interviews.
                        </p>
                    </div>

                </div>

            </div>

        </div>

    );
}


export default Dashboard;
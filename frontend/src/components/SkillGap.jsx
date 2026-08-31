import { useState } from "react";


function SkillGap({ user }) {

    const [role, setRole] =
        useState(
            user.target_role ||
            "Frontend Developer"
        );


    const [result, setResult] =
        useState(null);


    const [loading, setLoading] =
        useState(false);


    const analyze = async () => {

        setLoading(true);

        setResult(null);


        try {

            const response = await fetch(

                `http://localhost:5000/skill-gap/` +

                `${user.id}/` +

                `${encodeURIComponent(role)}`

            );


            const data = await response.json();


            if (!response.ok) {

                alert(data.message);

                return;

            }


            setResult(data);


        } catch {

            alert(
                "Cannot connect to backend."
            );

        } finally {

            setLoading(false);

        }

    };


    const getStatusClass = (status) => {

        if (status === "Ready") {

            return "status-ready";

        }

        if (status === "Improve") {

            return "status-improve";

        }

        return "status-missing";

    };


    return (

        <div className="section">

            <h1 className="page-title">
                🎯 Skill Gap Analyzer
            </h1>

            <p>
                Compare your current skills with
                the skills required for your target role.
            </p>


            <div className="form-box">

                <select
                    value={role}
                    onChange={(e) =>
                        setRole(e.target.value)
                    }
                >

                    <option>
                        Frontend Developer
                    </option>

                    <option>
                        Python Developer
                    </option>

                    <option>
                        Full Stack Developer
                    </option>

                    <option>
                        Data Analyst
                    </option>

                    <option>
                        AI Developer
                    </option>

                </select>


                <button onClick={analyze}>

                    {loading
                        ? "Analyzing..."
                        : "Analyze My Skills"}

                </button>

            </div>


            {result && (

                <div className="analysis">

                    <div className="readiness">

                        <p>
                            Career Readiness
                        </p>

                        <div className="percentage">

                            {result.readiness}%

                        </div>

                        <h2>
                            {result.role}
                        </h2>

                    </div>


                    <h2>
                        Skill Comparison
                    </h2>


                    <div className="gap-grid">

                        {result.skills.map(
                            (item, index) => (

                                <div
                                    className="gap-card"
                                    key={index}
                                >

                                    <h3>
                                        {item.skill}
                                    </h3>


                                    <p>
                                        Required:
                                        <strong>
                                            {" "}
                                            {item.required}
                                        </strong>
                                    </p>


                                    <p>
                                        Your Level:
                                        <strong>
                                            {" "}
                                            {item.your_level}
                                        </strong>
                                    </p>


                                    <span
                                        className={
                                            getStatusClass(
                                                item.status
                                            )
                                        }
                                    >
                                        {item.status}
                                    </span>

                                </div>

                            )
                        )}

                    </div>

                </div>

            )}

        </div>

    );
}


export default SkillGap;
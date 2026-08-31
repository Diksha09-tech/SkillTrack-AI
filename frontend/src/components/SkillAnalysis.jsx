import { useEffect, useState } from "react";


function SkillAnalysis({ user }) {

    const [skills, setSkills] = useState([]);

    const [skill, setSkill] = useState("");

    const [level, setLevel] =
        useState("Beginner");

    const [message, setMessage] =
        useState("");


    const loadSkills = async () => {

        const response = await fetch(
            `http://localhost:5000/skills/${user.id}`
        );

        const data = await response.json();

        setSkills(data);

    };


    useEffect(() => {

        loadSkills();

    }, [user.id]);


    const addSkill = async () => {

        if (!skill.trim()) {

            setMessage(
                "Please enter a skill."
            );

            return;

        }


        try {

            const response = await fetch(
                "http://localhost:5000/skills",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        user_id: user.id,

                        skill_name: skill,

                        skill_level: level

                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                setMessage(data.message);

                return;

            }


            setSkill("");

            setLevel("Beginner");

            setMessage(
                "Skill added successfully!"
            );

            loadSkills();


        } catch {

            setMessage(
                "Backend connection failed."
            );

        }

    };


    const deleteSkill = async (id) => {

        await fetch(
            `http://localhost:5000/skills/${id}`,
            {
                method: "DELETE"
            }
        );

        loadSkills();

    };


    return (

        <div className="section">

            <h1 className="page-title">
                🧠 My Skills
            </h1>

            <p>
                Add the skills you currently know.
            </p>


            <div className="form-box">

                <input
                    type="text"
                    placeholder="Example: Python"
                    value={skill}
                    onChange={(e) =>
                        setSkill(e.target.value)
                    }
                />


                <select
                    value={level}
                    onChange={(e) =>
                        setLevel(e.target.value)
                    }
                >

                    <option>
                        Beginner
                    </option>

                    <option>
                        Intermediate
                    </option>

                    <option>
                        Advanced
                    </option>

                </select>


                <button onClick={addSkill}>
                    Add Skill
                </button>

            </div>


            {message && (

                <p className="message">
                    {message}
                </p>

            )}


            <div className="skill-list">

                {skills.length === 0 && (

                    <div className="empty">

                        No skills added yet.

                    </div>

                )}


                {skills.map((item) => (

                    <div
                        className="skill-card"
                        key={item.id}
                    >

                        <div>

                            <h3>
                                {item.skill_name}
                            </h3>

                            <span className={
                                `level ${item.skill_level
                                    .toLowerCase()}`
                            }>
                                {item.skill_level}
                            </span>

                        </div>


                        <button
                            className="delete-btn"
                            onClick={() =>
                                deleteSkill(item.id)
                            }
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}


export default SkillAnalysis;
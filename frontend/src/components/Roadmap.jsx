import { useEffect, useState } from "react";


function Roadmap({ user }) {

    const [role, setRole] =
        useState(
            user.target_role ||
            "Frontend Developer"
        );


    const [roadmap, setRoadmap] =
        useState([]);


    const [loading, setLoading] =
        useState(false);


    const loadRoadmap = async () => {

        setLoading(true);


        try {

            const response = await fetch(

                `http://localhost:5000/roadmap/` +

                `${user.id}/` +

                `${encodeURIComponent(role)}`

            );


            const data = await response.json();


            if (response.ok) {

                setRoadmap(data.roadmap);

            }


        } catch {

            alert(
                "Cannot connect to backend."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadRoadmap();

    }, []);


    return (

        <div className="section">

            <h1 className="page-title">
                📚 Personalized Roadmap
            </h1>

            <p>
                Learn the skills you need for your
                target career.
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


                <button onClick={loadRoadmap}>

                    {loading
                        ? "Creating..."
                        : "Generate Roadmap"}

                </button>

            </div>


            <div className="timeline">

                {roadmap.map((item) => (

                    <div
                        className="roadmap-card"
                        key={item.week}
                    >

                        <div className="week">

                            Week {item.week}

                        </div>


                        <div>

                            <h2>
                                {item.topic}
                            </h2>

                            <p>
                                {item.status}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}


export default Roadmap;
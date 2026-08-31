import { useState } from "react";

import Login from "./components/Login";
import Register from "./components/Register";

import Dashboard from "./components/Dashboard";
import SkillAnalysis from "./components/SkillAnalysis";
import SkillGap from "./components/SkillGap";
import Roadmap from "./components/Roadmap";
import JobTracker from "./components/JobTracker";


function App() {

    const [user, setUser] = useState(
        JSON.parse(
            localStorage.getItem("skilltrack_user")
        )
    );


    const [page, setPage] = useState("dashboard");

    const [showRegister, setShowRegister] = useState(false);


    // ---------------------------------------
    // LOGOUT
    // ---------------------------------------

    const logout = () => {

        localStorage.removeItem(
            "skilltrack_user"
        );

        setUser(null);

        setPage("dashboard");
    };


    // ---------------------------------------
    // LOGIN SCREEN
    // ---------------------------------------

    if (!user) {

        if (showRegister) {

            return (

                <Register
                    onRegister={() =>
                        setShowRegister(false)
                    }

                    onLogin={() =>
                        setShowRegister(false)
                    }
                />

            );

        }


        return (

            <Login

                onLogin={(loggedUser) => {

                    localStorage.setItem(
                        "skilltrack_user",
                        JSON.stringify(loggedUser)
                    );

                    setUser(loggedUser);

                }}

                onRegister={() =>
                    setShowRegister(true)
                }

            />

        );

    }


    // ---------------------------------------
    // MAIN APPLICATION
    // ---------------------------------------

    return (

        <div className="app">

            <nav className="navbar">

                <div className="logo">

                    🚀 SkillTrack AI

                </div>


                <div className="nav-links">

                    <button
                        onClick={() =>
                            setPage("dashboard")
                        }
                    >
                        Dashboard
                    </button>


                    <button
                        onClick={() =>
                            setPage("skills")
                        }
                    >
                        My Skills
                    </button>


                    <button
                        onClick={() =>
                            setPage("gap")
                        }
                    >
                        Skill Gap
                    </button>


                    <button
                        onClick={() =>
                            setPage("roadmap")
                        }
                    >
                        Roadmap
                    </button>


                    <button
                        onClick={() =>
                            setPage("jobs")
                        }
                    >
                        Jobs
                    </button>


                    <button
                        className="logout"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </nav>


            <div className="welcome-bar">

                <span>
                    Welcome, <strong>{user.name}</strong> 👋
                </span>

                <span>
                    Target: <strong>
                        {user.target_role || "Not selected"}
                    </strong>
                </span>

            </div>


            <main>

                {page === "dashboard" && (

                    <Dashboard user={user} />

                )}


                {page === "skills" && (

                    <SkillAnalysis user={user} />

                )}


                {page === "gap" && (

                    <SkillGap user={user} />

                )}


                {page === "roadmap" && (

                    <Roadmap user={user} />

                )}


                {page === "jobs" && (

                    <JobTracker user={user} />

                )}

            </main>

        </div>

    );
}


export default App;
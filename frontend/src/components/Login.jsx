import { useState } from "react";


function Login({ onLogin, onRegister }) {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");


    const handleLogin = async (e) => {

        e.preventDefault();

        setMessage("");


        try {

            const response = await fetch(
                "http://localhost:5000/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                setMessage(data.message);

                return;

            }


            onLogin(data.user);


        } catch (error) {

            setMessage(
                "Cannot connect to backend."
            );

        }

    };


    return (

        <div className="auth-container">

            <div className="auth-card">

                <h1>🚀 SkillTrack AI</h1>

                <p>
                    Smart Career & Skill Gap Analyzer
                </p>


                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />


                    <button type="submit">
                        Login
                    </button>

                </form>


                {message && (

                    <p className="error">
                        {message}
                    </p>

                )}


                <p className="switch-text">

                    Don't have an account?

                    <button
                        className="link-button"
                        onClick={onRegister}
                    >
                        Register
                    </button>

                </p>

            </div>

        </div>

    );
}


export default Login;
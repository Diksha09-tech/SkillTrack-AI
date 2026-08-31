import { useState } from "react";


function Register({ onLogin }) {

    const [form, setForm] = useState({

        name: "",

        email: "",

        password: "",

        education: "",

        target_role: "Frontend Developer"

    });


    const [message, setMessage] = useState("");


    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };


    const handleRegister = async (e) => {

        e.preventDefault();

        setMessage("");


        try {

            const response = await fetch(
                "http://localhost:5000/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(form)
                }
            );


            const data = await response.json();


            if (!response.ok) {

                setMessage(data.message);

                return;

            }


            setMessage(
                "Registration successful! Please login."
            );


            setTimeout(() => {

                onLogin();

            }, 1000);


        } catch (error) {

            setMessage(
                "Cannot connect to backend."
            );

        }

    };


    return (

        <div className="auth-container">

            <div className="auth-card register-card">

                <h1>Create Account</h1>

                <p>
                    Start your career journey 🚀
                </p>


                <form onSubmit={handleRegister}>

                    <input
                        name="name"
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />


                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />


                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />


                    <input
                        name="education"
                        type="text"
                        placeholder="Education"
                        value={form.education}
                        onChange={handleChange}
                    />


                    <select
                        name="target_role"
                        value={form.target_role}
                        onChange={handleChange}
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


                    <button type="submit">
                        Create Account
                    </button>

                </form>


                {message && (

                    <p className="success">
                        {message}
                    </p>

                )}


                <p className="switch-text">

                    Already have an account?

                    <button
                        className="link-button"
                        onClick={onLogin}
                    >
                        Login
                    </button>

                </p>

            </div>

        </div>

    );
}


export default Register;
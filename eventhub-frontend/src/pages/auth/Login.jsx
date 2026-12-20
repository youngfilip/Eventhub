
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Button from "../../components/Button";

import api from "../../services/api";

import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem(
                "organiser",
                JSON.stringify(response.data.organiser)
            );

            navigate("/organiser/qr-scanner");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <FormContainer
                title="Welcome Back"
                subtitle="Log in to your EventHub account."
                onSubmit={handleSubmit}
                className="auth-card"
            >
                <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                />

                <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={loading}
                />

                {error && <p className="auth-error">{error}</p>}

                <Button
                    type="submit"
                    size="large"
                    className="auth-submit"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </Button>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/register">Create an account</Link>
                </p>
            </FormContainer>
        </div>
    );
}

export default Login;

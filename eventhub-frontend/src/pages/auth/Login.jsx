
import { Link } from "react-router-dom";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Button from "../../components/Button";

import "./Login.css";

function Login() {
    const handleSubmit = (event) => {
        event.preventDefault();

        // Backend login integration will come later.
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
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    required
                />

                <Button type="submit" size="large" className="auth-submit">
                    Login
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

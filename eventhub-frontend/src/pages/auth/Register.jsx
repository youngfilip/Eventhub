
import { Link } from "react-router-dom";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Button from "../../components/Button";

import "./Register.css";

function Register() {
    const handleSubmit = (event) => {
        event.preventDefault();

        // Backend registration integration will come later.
    };

    return (
        <div className="auth-page">
            <FormContainer
                title="Create Your Account"
                subtitle="Join EventHub and start creating experiences."
                onSubmit={handleSubmit}
                className="auth-card"
            >
                <Input
                    label="Full Name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                />

                <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    required
                />

                <Button type="submit" size="large" className="auth-submit">
                    Create Account
                </Button>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </FormContainer>
        </div>
    );
}

export default Register;

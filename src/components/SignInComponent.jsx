import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignInComponent = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")

    let [loading, updateLoading] = useState("")
    let [success, updateSuccess] = useState("")
    let [error, updateError] = useState("")

    // use usenavigate hook to automatically  navigate to home component
    let navigator = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        updateError("");
        updateSuccess("");
        updateLoading("Submitting Data.Please wait...")

        try {
            // create form data
            const user_data = new FormData()
            user_data.append("email", email);
            user_data.append("password", password);

            // get response from server
            const response = await axios.post("https://munga.alwaysdata.net/api/signin", user_data);
            console.log(response);
            if (response.data.user) {
                updateSuccess(response.data.message)
                updateLoading("")


                // to save user data after login
                localStorage.setItem("user", JSON.stringify(response.data.user));


                // Reroute to home page
                navigator("/")


            } else {
                updateError(response.data.message)
                updateLoading("")
            }

        } catch (error) {
            updateError(error.message)
            updateLoading("")
        }

    }


    return (
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h1>Sign In</h1>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handleSubmit}>
                    <input type="text"
                        className="form-control"
                        placeholder="Enter email"
                        required
                        value={email}
                        onChange={(e) => updateEmail(e.target.value)} /> <br />

                    <input type="password"
                        className="form-control"
                        placeholder="Enter password"
                        required
                        value={password}
                        onChange={(e) => updatePassword(e.target.value)} /> <br />

                    <button className="btn btn-dark">
                        Sign In
                    </button><br />

                    <Link to="/sign up">Don't have an account? Sign up.</Link>

                </form>
            </div>
        </div>
    )
}
export default SignInComponent;
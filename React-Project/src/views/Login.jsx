import { Link, Navigate } from "react-router-dom";

export default function Login() {
    const onSubmit = (ev) => {
        ev.preventDefault()
    }
    return(
        <div className="login-signup-form animated fadeInDown">
            <div className="form">
                <form onSubmit={onSubmit}>
                    <input type="Email" placeholder="Email"/>
                    <input type="Password" placeholder="Password" />
                    <button className="btn btn-block">Login</button>
                    <p className="message">
                        Not Registred? <Link to="/Signup">Create a New Account</Link>
                    </p>
                </form> 
            </div>
        </div>
    );
}
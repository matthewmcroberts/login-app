import React, { useState } from 'react'
import "./Login.css"
import Button from '../Button/Button'

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
    
        setUsernameError(!username.trim());
        setPasswordError(!password.trim());
    
        if (!username.trim() || !password.trim()) return;
    
        console.log(username);
        console.log(password);
    };

  return (
    <div className="login-container">
        <div className="login-leftContainer">
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"></img>
        </div>

        <div className="login-rightContainer">
            <form className="login-form" action="">
                <h1>Login</h1>
                <p>Need to create an account? <a href="/auth/create">Create Account</a></p>
                <div>
                    <label className="login-usernameLabel"><strong>Username or Email</strong></label>
                    <br />
                    <input className="login-usernameInput" type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    {usernameError && <p className="login-error">Required</p>}
                </div>
                <div>
                    <label className="login-passwordLabel"><strong>Password</strong></label>
                    <br />
                    <input className="login-passwordInput" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    {passwordError && <p className="login-error">Required</p>}
                </div>
                <Button handleSubmit={handleSubmit} name="Log in"/>
            </form>
        </div>
    </div>
  )
}

export default Login
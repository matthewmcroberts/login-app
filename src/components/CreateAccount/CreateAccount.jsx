import React, {useState} from 'react'
import Button from '../Button/Button';
import "./CreateAccount.css"

const CreateAccount = () => {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [rePassword, setRePassword] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rePasswordError, setRePasswordError] = useState(false);


    const handleSubmit = (e) => {
        e.preventDefault();
    
        setEmailError(!email.trim());
        setUsernameError(!username.trim());
        setPasswordError(!password.trim());
        setRePasswordError(!rePassword.trim());
    
        if (!email.trim() || !username.trim() || !password.trim() || !rePassword.trim()) return;
    
        console.log(email);
        console.log(username);
        console.log(password);
        console.log(rePassword);
    };

  return (
    <div>
        <form className="create-form">
            <h1>Create Account</h1>
            <p>Already have an account? Login <a href="/auth/login">Here</a></p>
            <div>
                <label className="create-emailLabel"><strong>Email</strong></label>
                <br />
                <input className="create-emailInput" type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                {emailError && <p className="create-error">Required</p>}
            </div>
            <div>
                <label className="create-usernameLabel"><strong>Username</strong></label>
                <br />
                <input className="create-usernameInput" type="text" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                {usernameError && <p className="create-error">Required</p>}
            </div>
            <div>
                <label className="create-passwordLabel"><strong>Password</strong></label>
                <br />
                <input className="create-passwordInput" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                {passwordError && <p className="create-error">Required</p>}
            </div>
            <div>
                <label className="create-passwordLabel"><strong>Re-enter Password</strong></label>
                <br />
                <input className="create-passwordInput" type="password" placeholder="Enter password" value={rePassword} onChange={(e) => setRePassword(e.target.value)}/>
                {rePasswordError && <p className="create-error">Required</p>}
            </div>
            <Button handleSubmit={handleSubmit} name="Submit"/>
        </form>
    </div>
  )
}

export default CreateAccount
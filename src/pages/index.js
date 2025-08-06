import React, { useState } from 'react';
import '../Styles/Login.css';
import logoo from '../assets-images/logotrans.png';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import '../Styles/Commonstyle.css';
import { Loader } from 'lucide-react';//for icons

function Fn_Load_index() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [btnloading, setbuttonLoading] = useState(false);

    const [visibleError, setVisibleError] = useState(false);
    const [messageError, setEMessage] = useState('');

    const [isbtnDisabled, setIsbtnDisabled] = useState(false);

    const navigate = useNavigate();

    const showError = (errorMsg) => {
        setEMessage(errorMsg); // Set the dynamic message
        setVisibleError(true); // Make the error message visible
        setTimeout(() => setVisibleError(false), 2000); // Auto-hide after 2 sec
    };

    const handlesignin = () => {
        if (username === "" || password === "") {
            showError("Fill all fields!");
        } else {
            setIsbtnDisabled(true);
            setbuttonLoading(true);//Loading inside the button
            setTimeout(() => { // redirect to login page after success
                setbuttonLoading(false);
                navigate('/signup');
            }, 2000);
        }
    };

    return (
        <div style={{ margintop: '125px' }}>

            <div class="overlay"></div>

            <div class="logo">
                <img src={logoo} alt="Netflix Logo" />
            </div>

            <div class="login-container">
                {/* Error message */}
                <div className={`error-message ${visibleError ? 'fade-in' : ''}`}>
                    {messageError}
                </div>
                <h1>Log In</h1>
                <form>
                    <input id='txtusername' class="cls-textbox" type="text" placeholder="User name" value={username} onChange={(e) => setUsername(e.target.value)}
                        required />
                    <input id='txtpassword' class="cls-textbox" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                        required />
                    <button className="cls-button" type="button" onClick={handlesignin} disabled={isbtnDisabled}>
                        {btnloading ? <Loader className="animate-spin" /> : null}
                        Log In
                    </button>
                </form>
                <div class="signup">
                    {/* New to My App? <a href="#">Sign up now</a>. */}
                    New to My App? <Link to="/signup">Sign up now</Link>.
                </div>
            </div>

        </div>
    );
}

export default Fn_Load_index;
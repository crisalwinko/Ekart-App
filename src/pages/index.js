import React, { useState } from 'react';
import '../Styles/Login.css';
import logoo from '../assets-images/logotrans.png';
import { useNavigate } from 'react-router-dom';

function Fn_Load_index() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handlesignin = () => {
        if (username === "" || password === "") {
            alert("Fill all fields!");
        } else {
            navigate('/signup');
        }
    };

    return (
        <div style={{ margintop: '125px' }}>
            <div class="overlay"></div>

            <div class="logo">
                <img src={logoo} alt="Netflix Logo" />
            </div>

            <div class="login-container">
                <h1>Sign In</h1>
                <form>
                    <input id='txtusername' type="text" placeholder="User name" value={username} onChange={(e) => setUsername(e.target.value)}
                        required />
                    <input id='txtpassword' type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                        required />
                    <input class="loginbtn" type="button" value="Sign in" onClick={handlesignin} />
                </form>
                {/* <div class="signup">
                    New to My App? <a href="#">Sign up now</a>.
                </div> */}
            </div>

        </div>
    );
}

export default Fn_Load_index;
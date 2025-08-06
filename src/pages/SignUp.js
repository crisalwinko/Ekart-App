import React, { useState } from 'react';
import '../Styles/Signup.css';
import '../Styles/Commonstyle.css'; // calling style
import { useNavigate } from 'react-router-dom'; // calling to navigate router dom
import { CircleX, Loader } from 'lucide-react';//for icons


function Fn_load_signup() {
    //To navigate call
    const navigate = useNavigate();

    const [visibleError, setVisibleError] = useState(false);
    const [visibleSuccess, setVisibleSuccess] = useState(false);
    const [messageError, setEMessage] = useState('');
    const [messagesuccess, setSMessage] = useState('');

    const [btnloading, setbuttonLoading] = useState(false);

    //const [file, setFile] = useState(null);
    //const [previewUrl, setPreviewUrl] = useState(null);

    const showError = (errorMsg) => {
        setEMessage(errorMsg); // Set the dynamic message
        setVisibleError(true); // Make the error message visible
        setTimeout(() => setVisibleError(false), 2000); // Auto-hide after 2 sec
    };

    const showSuccess = (successMsg, navigateTo) => {
        setSMessage(successMsg); // Set the dynamic message
        setVisibleSuccess(true); // Make the success message visible
        setbuttonLoading(true);//Loading inside the button
        setTimeout(() => { // redirect to login page after success
            setVisibleSuccess(false);
            setbuttonLoading(false);
            navigate(navigateTo);
        }, 2000);
    };

    const [formData, setFormData] = useState({
        username: '',
        emailId: '',
        mobile: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = () => {
        if (formData.username === "") {
            showError('Enter Username!');
        } else if (formData.emailId === "") {
            showError('Enter Email!');
        } else if (formData.password === "" && formData.confirmPassword === "") {
            showError('Enter Passwords!');
        } else if (formData.password !== formData.confirmPassword) {
            showError('Passwords do not match!');
        } else if (formData.mobile === "" || formData.mobile.length !== 10) {
            showError('Enter valid Mobile!');
        } else {
            showSuccess('Saved Successfully , Please Login!', '/Login');
        }
    };

    const handleclear = () => {
        setFormData({
            username: '',
            emailId: '',
            mobile: '',
            password: '',
            confirmPassword: '',
            profile: '',
        });
    };

    // const handleprofilechange = (e) => {
    //     const selectedFile = e.target.files[0];
    //     setFile(selectedFile);
    //     if (selectedFile) {
    //         setPreviewUrl(URL.createObjectURL(selectedFile));
    //     }
    // };

    return (
        <div>
            {/* Success message */}
            <div className={`Success-message ${visibleSuccess ? 'fade-in' : ''}`}>
                {messagesuccess}
            </div>
            {/* Error message */}
            <div className={`error-message ${visibleError ? 'fade-in' : ''}`}>
                {messageError}
            </div>
            <div className="signup-container">
                <h1 style={{ color: "white" }}>Sign In</h1>

                <form className="signup-form">
                    <table>
                        <tr>
                            <td></td>
                            <td align='right'>
                                <button class="cls-icons" type="button" onClick={() => navigate('/Login')}><CircleX /></button>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input
                                    type="text" name="username" class="cls-textbox" placeholder='Username' value={formData.username} onChange={handleChange} required
                                />
                            </td>
                            <td>
                                <input
                                    type="email" name="emailId" class="cls-textbox" placeholder='Email ID' value={formData.emailId} onChange={handleChange} required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <input
                                    type="password" name="password" class="cls-textbox" placeholder='Password' value={formData.password} onChange={handleChange} required
                                />
                            </td>
                            <td>
                                <input
                                    type="password" name="confirmPassword" class="cls-textbox" placeholder='Confirm Password' value={formData.confirmPassword} onChange={handleChange} required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <input
                                    type="number" name="mobile" class="cls-textbox" placeholder='Mobile' maxLength={10} value={formData.mobile} onChange={handleChange} required
                                />
                            </td>

                        </tr>

                        {/* <tr>
                            <td> <input type="file" onChange={handleprofilechange} /></td>
                            <td>{previewUrl && <img src={previewUrl} alt="Preview" width="100" />}</td>
                        </tr> */}

                        <tr>
                            <td>
                                <button class="cls-button" type="button" onClick={handleSave} disabled={btnloading}>
                                    {btnloading ? <Loader className="animate-spin" /> : null}Save</button>
                            </td>
                            <td>
                                <button class="cls-button" type="button" onClick={handleclear}>Clear</button>
                            </td>
                        </tr>
                    </table>
                </form>
            </div>
        </div>

    );
}

export default Fn_load_signup;
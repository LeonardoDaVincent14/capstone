import React, { useState } from 'react';
import './Login&Registration.css';

const LoginRegistration = () => {
    
 const [action, setAction] = useState('');
        const registerLink = () => {
            setAction(' active');
        };

        const loginLink = () => {
            setAction(' ');
        };

  return (
    <div className={`wrapper${action}`}>
        <div className="form-box login">
        <form action="#">
            <h2>Login</h2>
            <div className="input-box">
                <input type="text" placeholder="Email or Username" required/>
            </div>
            <div className="input-box">
                <input type="password" placeholder="Password" required/>
            </div>

            <div className="remember-forgot">
                <label><input type="checkbox"/>Remember me</label>
                <a href="#">Forgot Password?</a> 
            </div>
            <form action="home">
            <button type="submit">Login</button>
            </form>


            <div className="register-link">   
                <p>Don't have an account?<a href="#" onClick={registerLink}> Register </a></p>
            </div>
            </form>
            </div>


            <div className="form-box register">
            <form action="#">
            <h2>Registration</h2>
            <div className="input-box">
                <input type="text" placeholder="Username" required/>
            </div>
            <div className="input-box">
                <input type="email" placeholder="Email" required/>
            </div>
            <div className="input-box">
                <input type="password" placeholder="Password" required/>
            </div>
            <div className="remember-forgot">
                <label><input type="checkbox"/>I agree to the terms & conditions</label></div>
            <button type="submit">Register</button>

            <div className="login-link">   
                <p>Already have an account?<a href="#" onClick={loginLink}> Login </a></p>
            </div>
            </form>
        </div>

    </div>
    );
};

export default LoginRegistration;
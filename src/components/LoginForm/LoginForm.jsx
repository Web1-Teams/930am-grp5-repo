import React from "react";
import './LoginForm.css'

const LoginForm = () => {
         return (
         <div className="Wrapper">

                <form action="">
                    <h1>Login</h1>

                    <div className="input-box">
                    <input type="text" placeholder="Username" required />
                </div>
                <div className="input-box">
                    <input type="password" placeholder="Password" required  minLength={8}  maxLength={16}/>
                </div>


                <div className="remember-forgot">

                    <label > <input type="checkbox" />Remember me</label>
                    <a href="/forgot-password">Forgot password?</a>

                </div>

                <button type="submit">Login</button>

                <div className="register-link">

                <p>Don't have an account? <a href="/register">Register</a></p>


                </div>


                </form>
              
        </div>
            );
    }

export default LoginForm
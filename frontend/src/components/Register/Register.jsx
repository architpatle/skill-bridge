import React, { useState } from 'react'

import styles from './Register.module.css';
import Button from '../ui/Button/Button';

import { RiCloseFill } from "react-icons/ri";

const Login = ({ handleClick }) => {
    return (<div className={`${styles.loginWrapper}`}>
        <div className={`${styles.topWrapper}`}>
            <h3 className={`${styles.headingExtra} cardHeading`}>Welcome Back!</h3>
            <p>Continue your journey towards career readiness.</p>
        </div>
        <div className={`${styles.formWrapper}`}>
            <form>
                <input type="email" name="email" placeholder='Enter your email' required />
                <input type="password" name="password" placeholder='Enter your password' required />
                <Button value="Login" />
            </form>
        </div>
        <div className={`${styles.bottomWrapper}`}>
            <p>New to SkillBridge?</p>
            <a onClick={() => handleClick("Signup")}> Create an account</a>
        </div>
    </div>
    )
}

const Signup = ({ handleClick }) => {

    return (
        <div className={`${styles.signupWrapper}`}>
            <div className={`${styles.topWrapper}`}>
                <h3 className={`${styles.headingExtra} cardHeading`}>Start Your Journey!</h3>
                <p>Your journey to career readiness starts here.</p>
            </div>
            <div className={`${styles.formWrapper}`}>
                <form>
                    <input type="text" name="fullName" placeholder='Enter your full name' required />
                    <input type="email" name="email" placeholder='Enter your email' required />
                    <input type="password" name="password" placeholder='Set your password' required />
                    <Button value="Create Account" />

                </form>
            </div>
            <div className={`${styles.bottomWrapper}`}>
                <p>Already have an account?</p>
                <a onClick={() => handleClick("Login")}> Login</a>
            </div>
        </div>
    )
}

const Register = ({ registerOpen, setRegisterOpen }) => {
    const [tab, setTab] = useState("Login");

    const handleClick = (tabActive) => {
        setTab(tabActive);
    }

    return (
        <div className={`${styles.pageWrapper} ${registerOpen ? styles.open : ' '}  `}>
            <div className={`${styles.modalWrapper}`}>

                <div className={`${styles.tabsWrapper}`}>

                    <div className={`${styles.tabs} ${tab === "Login" ? styles.tabActive : ' '}`}
                        onClick={() => handleClick("Login")}
                    >
                        <span>Login</span>
                    </div>

                    <div className={`${styles.tabs} ${tab === "Signup" ? styles.tabActive : ' '}`}
                        onClick={() => handleClick("Signup")}
                    >
                        <span>Signup</span>
                    </div>

                </div>

                <div className={`${styles.registerWrapper}`}>

                    {tab == "Login" && <Login handleClick={handleClick} />}
                    {tab == "Signup" && <Signup handleClick={handleClick} />}

                    <div onClick={() => { setRegisterOpen(false) }} className={`${styles.close}`}>
                        <RiCloseFill size={24} />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Register

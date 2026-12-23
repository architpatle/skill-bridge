import React from 'react'

import styles from './Register.module.css';
import Button from '../ui/Button/Button';

import { RiCloseFill } from "react-icons/ri";

const Register = () => {
    return (
        <div className={`${styles.pageWrapper}`}>
            <div className={`${styles.registerWrapper}`}>

                <div className={`${styles.loginWrapper}`}>
                    <div className={`${styles.topWrapper}`}>
                        <h3 className={`${styles.headingExtra} cardHeading`}>Welcome Once Again!</h3>
                        <p>It's great to see you back.</p>
                    </div>
                    <div className={`${styles.formWrapper}`}>
                        <form>
                            <input type="email" name="email" placeholder='Enter your email' required />
                            <input type="password" name="password" placeholder='Enter your password' required />
                            <Button value="Login" />
                        </form>
                    </div>
                    <div className={`${styles.bottomWrapper}`}>
                        <p>New to <span>SkillBridge</span>?</p>
                        <a href=""> Signup</a>
                    </div>
                </div>



                <div className={`${styles.signupWrapper}`}>
                    <div className={`${styles.topWrapper}`}>
                        <h3 className={`${styles.headingExtra} cardHeading`}>New to <span>SkillBridge</span>?</h3>
                        <p>Register now to unlock the SkillBridge features.</p>
                    </div>
                    <div className={`${styles.formWrapper}`}>
                        <form>
                            <input type="text" name="fullName" placeholder='Enter Your Full Name' required />
                            <input type="email" name="email" placeholder='Enter your email' required />
                            <input type="password" name="password" placeholder='Set your password' required />
                            <Button value="Signup" />

                        </form>
                    </div>
                    <div className={`${styles.bottomWrapper}`}>
                        <p>Already have an account?</p>
                        <a href=""> Login</a>
                    </div>
                </div>

                <div className={`${styles.close}`}>
                    <RiCloseFill size={24} />
                </div>
            </div>
        </div>
    )
}

export default Register

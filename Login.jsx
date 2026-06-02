import React, { useState } from 'react'
import { auth, db } from '../../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { Link, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { BarLoader } from 'react-spinners'

export const Login = () => {

    const [email, setemail] = useState()
    const [password, setpassword] = useState()
    const [Load, setLoad] = useState(false)
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoad(true)

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const user = userCredential.user

            const userDoc = await getDoc(doc(db, "users", user.uid))
            if (userDoc.exists()) {
                const userData = userDoc.data()

                if (userData.status) {
                    sessionStorage.setItem("userId", user.uid)
                    sessionStorage.setItem("email", email)
                    sessionStorage.setItem("userType", userData?.userType)
                    sessionStorage.setItem("contact", userData?.contact)
                    sessionStorage.setItem("isLogin", true)

                    toast.success("Login successfully")

                    setTimeout(() => {
                        if (userData.userType === 1) {
                            nav("/admin")
                        } else {
                            nav("/")
                        }
                    }, 1500)
                } else {
                    toast.error("User is blocked")
                }
            } else {
                toast.error("User data not found")
            }
        } catch (error) {
            console.error("Login Error:", error.message)
            toast.error("Invalid credentials")
        } finally {
            setLoad(false)
        }
    }

    return (
        <>
            <ToastContainer />

            {Load ? (
               <>
                    <BarLoader
                        color="#fbbf24" // optional: make it match your theme (yellow)
                        cssOverride={{
                            position: "fixed",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "200px",
                            zIndex: "9999",
                            display: "block",
                        }}
                    />
                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(255, 255, 255, 0.8)", // light overlay
                            zIndex: "9998",
                        }}
                    ></div>

               </>
            ) : (
                <>
                    {/* Banner Area Starts */}
                    <section className="banner-area banner-area2 contact-bg text-center">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <h1><i>Login</i></h1>
                                    <p className="pt-2">
                                        <i></i>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Contact Form */}
                    <section className="contact-form section-padding3 mt-5">
                        <div className="container mt-5">
                            <div className="row mt-5 justify-content-center">
                                <div className="col-lg-9 mt-5">
                                    <div className="card shadow-lg border-0 rounded-3">
                                        <div className="card-body p-4">
                                            <div className="mx-5 my-3">
                                                <form className="mx-5" onSubmit={handleSubmit}>
                                                    <input
                                                        type="email"
                                                        className="form-control mb-3"
                                                        placeholder="Enter email address"
                                                        value={email}
                                                        onChange={(e) => setemail(e.target.value)}
                                                        required
                                                    />

                                                    <input
                                                        type="password"
                                                        className="form-control mb-3"
                                                        placeholder="Enter password"
                                                        value={password}
                                                        onChange={(e) => setpassword(e.target.value)}
                                                        required
                                                    />

                                                    <p>
                                                        Don't have an account?{" "}
                                                        <Link to="/register">Register</Link>
                                                    </p>

                                                    <button type="submit" className="btn btn-warning w-100 rounded-pill">
                                                        Login
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </>
    )
}

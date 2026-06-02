import React, { useState } from 'react'
import { auth, db } from '../../firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc, Timestamp } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { BarLoader } from 'react-spinners'

export const Register = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [contact, setContact] = useState("")
    const [address, setAddress] = useState("")
    
    const [Load, setLoad] = useState(false)
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoad(true)

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            const user = userCredential.user

            // Save user data into Firestore
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                contact: contact,
                address: address,
                userType: 2,   // 0 = normal user, 1 = admin
                status: true,
                createdat: Timestamp.now()
            })

            // Store session values
            sessionStorage.setItem("userId", user.uid)
            sessionStorage.setItem("email", email)
            sessionStorage.setItem("userType", 0)
            sessionStorage.setItem("isLogin", true)
            
            toast.success("Register successfull")
            setTimeout(() => {
                // nav("/")
            }, 1500); // redirect after register
        } catch (error) {
            console.error("Error Registering:", error.message)
            setLoad(false)

        }
        setLoad(false)

    }

    return (
        <>  
        <ToastContainer/>
           

        {
            Load?
                    <BarLoader cssOverride={{
                        display: "block",
                        marginTop: "25%",
                        margin: "auto"
                    }} />
            :
            <>
                        <section className="banner-area banner-area2 contact-bg text-center">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <h1>
                                            <i>Register</i>
                                        </h1>
                                        <p className="pt-2">
                                            <i>Join us today and start your journey!</i>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="contact-form section-padding3 mt-5">
                            <div className="container mt-5 ">
                                <div className="row mt-5 justify-content-center">
                                    <div className="col-lg-9 mt-5">
                                        <div className="card shadow-lg border-0 rounded-3">
                                            <div className="card-body p-4">
                                                <div className="mx-5 my-3">
                                                    <form className='mx-5' onSubmit={handleSubmit}>

                                                        <input
                                                            type="text"
                                                            className="form-control mb-3"
                                                            placeholder="Full Name"
                                                            value={name}
                                                            onChange={(e) => setName(e.target.value)}
                                                            required
                                                        />

                                                        <input
                                                            type="email"
                                                            className="form-control mb-3"
                                                            placeholder="Enter email address"
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            required
                                                        />

                                                        <input
                                                            type="password"
                                                            className="form-control mb-3"
                                                            placeholder="Enter password"
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                            required
                                                        />

                                                        <input
                                                            type="text"
                                                            className="form-control mb-3"
                                                            placeholder="Contact Number"
                                                            value={contact}
                                                            onChange={(e) => setContact(e.target.value)}
                                                            required
                                                        />

                                                        <textarea
                                                            className="form-control mb-3"
                                                            placeholder="Enter Address"
                                                            rows="3"
                                                            value={address}
                                                            onChange={(e) => setAddress(e.target.value)}
                                                            required
                                                        ></textarea>

                                                        <button type="submit" className="btn btn-warning w-100 rounded-pill">
                                                            Register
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

        }


         
         
        </>
    )
}

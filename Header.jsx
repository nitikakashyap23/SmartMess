import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const Header = () => {

    const nav=useNavigate()

    const logout=()=>{
        Swal.fire({
            title: "Did you want to Logout?",
            // text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Logout!"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "LogOut!",
                    // text: "Your file has been deleted.",
                    icon: "success"
                });

                sessionStorage.clear()
                nav("/login")
            }
        });
    }
  return (
    <>
          <header className="header-area header-area2">
              <div className="container">
                  <div className="row">
                      <div className="col-lg-2">
                          <div className="logo-area">
                             
                                  {/* <img src="assets/images/logo/logo2.png" alt="logo" /> */}
                                <h2 > SmartMess</h2>
                             
                          </div>
                      </div>
                      <div className="col-lg-10">
                          <div className="custom-navbar">
                              <span />
                              <span />
                              <span />
                          </div>
                          <div className="main-menu main-menu2">
                              <ul>
                                  <li className="active">
                                      <Link to="/">home</Link>
                                  </li>
                                  <li>
                                      <Link to={"/viewcategory"}>Category</Link>
                                  </li>
                                  <li>
                                      <Link to={"/cart"}>Cart</Link>
                                  </li>
                                   <li>
                                       <Link to={"/viewOrder"}>viewOrder</Link>
                                   </li>
                                   <li>
                                       <Link to={"/offers"}>Offers</Link>
                                   </li>
  {/* <li>
                                       <Link to={"/feedback"}>Feedback</Link>
                                   </li> */}

                                  
                                
                                  <li >
                                     {
                                        sessionStorage.getItem("isLogin")=="true"?
                                              <button onClick={logout} className='btn btn-warning text-light' >Logout</button>
                                        :
                                              <Link className='btn btn-warning' to={"/login"}>Login</Link>
                                     }
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
              </div>
          </header>

    </>
  )
}

export default Header
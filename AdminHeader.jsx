import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const AdminHeader = () => {


    const nav = useNavigate()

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
                                                      <Link href="index.html" className='text-center text-warning h2'>
                                SmartMess
                                                      </Link>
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
                                        <Link href="index.html">home</Link>
                                    </li>

                                    <li>
                                        <Link href="#">Category</Link>
                                        <ul className="sub-menu">
                                            <li>
                                                <Link to={"/admin/addcategory"}>AddCategory</Link>
                                            </li>
                                            <li>
                                                <Link to={"/admin/managecategory"}>ManageCategory</Link>

                                            </li>
                                        </ul>
                                    </li>

                                    <li>
                                        <Link href="#">Menu</Link>
                                        <ul className="sub-menu">
                                            <li>
                                                <Link to={"/admin/addmenuitem"}>Add Menu Item</Link>
                                            </li>
                                            <li>
                                                <Link to={"/admin/managemenuitem"}>Manage Menu Item</Link>

                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link href="#">Order</Link>
                                        <ul className="sub-menu">
                                            <li>
                                                <Link to={"/admin/AdminOrderView"}>Order View</Link>
                                            </li>
                                            <li>
                                                <Link to={"/admin/managemenuitem"}>Manage Menu Item</Link>

                                            </li>
                                        </ul>
                                    </li>

                                    <li>
                                        <Link href="#">Offers</Link>
                                        <ul className="sub-menu">
                                            <li>
                                                <Link to={"/admin/AddOffer"}>Add Offer</Link>
                                            </li>
                                            <li>
                                                <Link to={"/admin/ManageOffer"}>Manage Offers</Link>
                                            </li>
                                        </ul>
                                    </li>

                                    <li >
                                        {
                                            sessionStorage.getItem("isLogin") == "true" ?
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

export default AdminHeader
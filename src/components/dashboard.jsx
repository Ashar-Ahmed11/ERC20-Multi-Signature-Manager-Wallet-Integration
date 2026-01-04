import React, { useEffect } from "react";

import {
    BrowserRouter as Router,
    Switch,
    Route,
    Link,
    useLocation
} from "react-router-dom";
import { ConnectKitButton } from "connectkit";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import Swap from "./swap";
import AdminLinks from "./adminLinks";
import MultisigWallets from "./multisigwallets";
import Transactions from "./transactions";
// import Home from "./home";


// import { useEffect } from "react";
const Dashboard = () => {
    const location = useLocation();

    const history = useHistory()


    // if (!authToken) {
    //     history.push('/sign-in')
    // }
   



    return (
        <div>
            {/* Navbar for mobile */}
            <nav className="navbar navbar-dark bg-secondary d-md-none">
                <div className="container-fluid">
                    <button
                        className="btn btn-outline-light"
                        type="button"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#mobileSidebar"
                        aria-controls="mobileSidebar"
                    >
                        ☰ Menu
                    </button>

                    <div className="">
                        <a
                            href="#"
                            className="d-flex align-items-center text-white text-decoration-none "
                            
                            aria-expanded="false"
                        >
                         
                                                               <ConnectKitButton  />

                        </a>
                        
                    </div>
                </div>
            </nav>

            <div className="container-fluid">
                <div className="row flex-nowrap">
                    {/* Sidebar for larger screens */}
                    <div style={{ position: "sticky", height: "100vh", top: 0 }} className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 bg-secondary d-none d-md-block">
                        <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-white min-vh-100">
                            <a
                                href="/dashboard/"
                                className="d-flex align-items-center pb-3 mb-md-0 me-md-auto text-white text-decoration-none"
                            >
                                <span className="fs-5 d-none d-sm-inline">Menu</span>
                            </a>
                            <ul
                                className="nav w-100 nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start"
                                id="menu"
                            >
                                <AdminLinks />
                            </ul>
                            <hr />
                            <div className=" pb-4">
                                <a
                                    href="#"
                                    className="d-flex align-items-center text-white text-decoration-none "
                             
                               
                                    aria-expanded="false"
                                >
                                            <ConnectKitButton  />
                                   
                                </a>
                               
                            </div>
                        </div>
                    </div>

                    {/* Offcanvas Sidebar for Mobile */}
                    <div
                        className="offcanvas offcanvas-start bg-secondary text-white"
                        id="mobileSidebar"
                        aria-labelledby="mobileSidebarLabel"
                    >
                        <div className="offcanvas-header">
                            <h5 className="offcanvas-title" id="mobileSidebarLabel">
                                Menu
                            </h5>
                            <button
                                type="button"
                                className="btn-close text-reset"
                                data-bs-dismiss="offcanvas"
                                aria-label="Close"
                                style={{ filter: "invert(1)", opacity: 1 }}
                            ></button>
                        </div>
                        <div className="offcanvas-body">
                            <ul className="nav nav-pills flex-column">

                                <AdminLinks mobile={true} />
                            </ul>
                        </div>
                    </div>

                    {/* Main Content */}
                 <div className="col py-3">
                 
                        <Switch>
                            <Route exact path="/">
                                <MultisigWallets/>      
                            </Route>
                        </Switch>
                        <Switch>
                            <Route exact path="/wallet-requests">
                              <Swap/>
                            </Route>
                        </Switch>
                        <Switch>
                            <Route exact path="/transactions">
                               <Transactions/>
                            </Route>
                        </Switch>
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default Dashboard;



// <Route path="/dashboard/user-dashboard/staking">
// <Staking/>

// </Route>
// <Route path="/dashboard/user-dashboard/transfer">
// <Transfer/>

// </Route>
// <Route path="/dashboard/user-dashboard/referrals">
// {/* <h1>hellworld</h1> */}
// <Referrals/>

// </Route>
// <Route path="/dashboard/user-dashboard/withdraw">
// <Withdraw/>

// </Route>
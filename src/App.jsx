import React from "react";
// import { ConnectKitButton } from "connectkit";
import { useReadContract, useWriteContract } from 'wagmi'
import { abi, deployedaddr } from './contract/info.jsx'
import { formatEther, parseEther } from 'viem'
import { useAccount } from "wagmi";
import { config } from "./components/config.jsx";
import Navbar from "./components/navbar.jsx";
import { useState, useEffect } from "react";
import { useBalance } from 'wagmi'
import { useWaitForTransactionReceipt } from 'wagmi'
import Dashboard from "./components/dashboard.jsx";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import Nft from "./components/nft.jsx";
import { ToastContainer } from "react-toastify";
import Swap from "./components/swap.jsx";
// import { useWriteContract } from "wagmi"

// import './App.css';

function App() {


  return (
    <Router>
       <ToastContainer/>
      <div >
        {/* <Navbar /> */}


        <Switch>
          <Route path="/"  >
            <Dashboard />
          </Route>
          {/* <Route exact path="/">
            <Swap />
          </Route> */}



        </Switch>
      </div>

    </Router >
  );
}

export default App;

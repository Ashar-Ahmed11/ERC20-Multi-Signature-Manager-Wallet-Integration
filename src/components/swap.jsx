import React from "react";
// import { ConnectKitButton } from "connectkit";
import { useReadContract, useWriteContract } from 'wagmi'
import { abi, deployedaddr } from '../contract/info.jsx'
import { formatEther, parseEther } from 'viem'
import { useAccount } from "wagmi";
import { config } from "./config.jsx";

import { useState, useEffect } from "react";
import { useBalance } from 'wagmi'
import { useWaitForTransactionReceipt } from 'wagmi'

import { toast } from 'react-toastify';
import { multisigABI } from "../contract/multisigmanagerinfo.jsx";
import { multisigmanageraddr } from "../contract/multisigmanagerinfo.jsx";
// import { useWriteContract } from "wagmi"

// import './App.css';

function Swap() {


  const connectedaddress = useAccount(config)
  // console.log(connectaddress.address);
  const currentUserETH = useBalance({
    address: connectedaddress.address,
  })






  const { data, writeContract, error, isSuccess } = useWriteContract(

  )

  // const transaction = useWaitForTransactionReceipt({})
  const { isError, isLoading } = useWaitForTransactionReceipt({
    hash: data,
    confirmations: 2,
    config
  })

  console.log(`This is the data=> ${data}`);


  console.log(isLoading);



  // useEffect(() => {
  //   first

  //   return () => {
  //     second
  //   }
  // }, [result])

  console.log(writeContract);


  function swapToken() {
    if (currentSwap == "ASH") {
      writeContract({
        abi,
        address: deployedaddr,
        functionName: 'buyToken',

        value: parseEther(`${input1 / 10000}`)

      })


      // const thetransaction = transaction({hash:writeContract})
      // console.log(thetransaction);

    }

    else {
      writeContract({
        abi,
        address: deployedaddr,
        functionName: 'sellToken',
        args: [`${input1 * 10 ** 22}`]

      })
    }
  }









  console.log(isSuccess);



  console.log('THE ERRORS', error && error.shortMessage);






  // console.log(data);

  // console.log(totalSupply);

  // console.log(!isPending&&formatEther(totalSupply));

  // console.log(deployedaddr);


  const [currentSwap, setCurrentSwap] = useState("ASH")

  const [input1, setInput1] = useState(0)
  // console.log(parseEther(`${input1*10000}`));
  const { data: totalSupply, isPending } = useReadContract({
    abi,
    address: deployedaddr,
    functionName: 'balanceOf',
    args: [`${connectedaddress.address}`],
    watch: isLoading
  })
  const { data: multisigmanager } = useReadContract({
    abi: multisigABI,
    address: multisigmanageraddr,
    account: connectedaddress.address,
    functionName: 'getAllUserWalletRequests',
    // args: [`${connectedaddress.address}`],
    watch: isLoading
  })

  const parseData = (theData) => {
    if (theData?.length > 0) {
      return theData[0].map((e, i) => {
        return {
          RequestIndex: Number(e),
          wallets: theData[1][Number(e) - 1].map((e1, i) => { return { address: e1, status: theData[2][Number(e) - 1][i] } })
        }
      })
    }
    else {
      return []
    }
  }
  console.log(parseData(multisigmanager));


  const checkAllStatus = (theData) => {
    
    let {status:conenctedAddrStatus} = theData.find(({address})=>address==connectedaddress.address)
  
    return conenctedAddrStatus
  }

  const acceptWalletRequest = (walletRequestIndex) => {
    writeContract({
      abi: multisigABI,
      address: multisigmanageraddr,
      functionName: 'acceptWalletRequest',
      args: [walletRequestIndex]

    })
  }

  const { data: userOptInStatus } = useReadContract({
    abi: multisigABI,
    address: multisigmanageraddr,
    functionName: 'optIn',
    args: [`${connectedaddress.address}`],
    watch: isLoading
  })

  console.log('USER OPT IN STATUS=>', userOptInStatus);

  const optIn = () => {
    writeContract({
      abi: multisigABI,
      address: multisigmanageraddr,
      account: connectedaddress.address,
      functionName: 'toggleOptIn'

    })
  }

  // console.clear()



  const [walletsOfRequests, setWalletsOfRequests] = useState([])

  const createSigWalletRequest = () => {
    writeContract({
      abi: multisigABI,
      address: multisigmanageraddr,
      functionName: 'CreateWalletSigRequest',
      args: [walletsOfRequests]


    })
  }

  useEffect(() => {
    if (error?.shortMessage) {
      toast.error(error.shortMessage)
    }
  }, [error])

  return (
    <div >

      <h1 className="text-center">User Wallet Requests
      </h1>

      <div className="container">
        <div className="d-flex justify-content-between">
          <div class="form-check form-switch">
            <input onClick={() => optIn()} class="form-check-input" checked={userOptInStatus ? true : false} type="checkbox" role="switch" id="switchCheckDefault" />
            <label class="form-check-label" for="switchCheckDefault">Opt in for requests</label>
          </div>
          <button data-bs-toggle="modal" data-bs-target="#exampleModal" className="btn btn-outline-primary">Create Request</button>
        </div>
        <div className="row">
          {parseData(multisigmanager).map(({ RequestIndex, wallets }) => {
            return <div class="card m-2" style={{ width: "18rem" }}>

              <div class="card-body">
                <h5 class="card-title">Request ID: {RequestIndex}</h5>
                {wallets.map((e) => {
                  return <p class={`card-text ${e.status ? "text-success" : "text-danger"}`}  >{e.address}</p>
                })}

                <button onClick={() => acceptWalletRequest(RequestIndex)} disabled={checkAllStatus(wallets) ? true : false} class={`btn btn-${checkAllStatus(wallets) ? "success" : "primary"}`}>Accept</button>
              </div>
            </div>
          })}
        </div>
      </div>

      <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">Create Multi Sig Wallet Request</h1>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <button onClick={() => setWalletsOfRequests([...walletsOfRequests, ""])} className="btn btn-outline-primary">Add Wallets</button>
              {walletsOfRequests.map((wallet, i) => (
                <div key={i} className="d-flex my-2">
                  <input
                    type="text"
                    placeholder="Wallet Address"
                    className="form-control"
                    value={wallet}
                    onChange={(e) => {
                      const updated = [...walletsOfRequests];
                      updated[i] = e.target.value;
                      setWalletsOfRequests(updated);
                    }}
                  />

                  <button
                    onClick={() => {
                      setWalletsOfRequests(
                        walletsOfRequests.filter((_, index) => index !== i)
                      );
                    }}
                    className="btn btn-outline-danger mx-2"
                  >
                    X
                  </button>
                </div>
              ))}


            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" onClick={() => createSigWalletRequest()} class="btn btn-primary">Create</button>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}

export default Swap;

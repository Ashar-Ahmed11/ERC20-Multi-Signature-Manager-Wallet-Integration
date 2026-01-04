import React from "react";
/* global BigInt */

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
import { multisigWalletABI } from "../contract/multisigwalletinfo.jsx";
// import './App.css';

function MultisigWallets() {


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

        let { status: conenctedAddrStatus } = theData.find(({ address }) => address == connectedaddress.address)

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

    useEffect(() => {
        if (error?.shortMessage) {
            toast.error(error.shortMessage)
        }
    }, [error])

    const [walletsOfRequests, setWalletsOfRequests] = useState([])



    const createSigWalletRequest = () => {
        writeContract({
            abi: multisigWalletABI,
            address: multisigmanageraddr,
            functionName: 'CreateWalletSigRequest',
            args: [walletsOfRequests]


        })
    }

    const { data: allUserWallets } = useReadContract({
        abi: multisigABI,
        address: multisigmanageraddr,
        account: connectedaddress.address,
        functionName: 'getAllUserWallets',
        watch: isLoading
    })


    console.log(allUserWallets);




    const ETHERSCAN_API_KEY = "WDCRH7YX83FSHB31VPD6KC6RBNTVTZY7VK";

    const SEPOLIA_API = "https://api.etherscan.io/v2/api";

    async function getERC20TokensHeldByContract(CONTRACT_ADDRESS) {
        const balances = {};

        const url = `${SEPOLIA_API}?module=account&action=tokentx&address=${CONTRACT_ADDRESS}&startblock=0&endblock=99999999&sort=asc&apikey=${ETHERSCAN_API_KEY}&chainid=11155111`;

        // 1. Fetch ERC20 Transfer events
        const response = await fetch(url);
        const data = await response.json();

        if (data.status !== "1") {
            throw new Error(data.message || "Failed to fetch token transfers");
        }

        // 2. Track balances per token
        for (const tx of data.result) {
            const token = tx.contractAddress.toLowerCase();
            const value = BigInt(tx.value);

            if (!balances[token]) {
                balances[token] = {
                    tokenAddress: token,
                    tokenName: tx.tokenName,
                    tokenSymbol: tx.tokenSymbol,
                    tokenDecimal: Number(tx.tokenDecimal),
                    balance: 0n
                };
            }

            if (tx.to.toLowerCase() === CONTRACT_ADDRESS.toLowerCase()) {
                balances[token].balance += value;
            }

            if (tx.from.toLowerCase() === CONTRACT_ADDRESS.toLowerCase()) {
                balances[token].balance -= value;
            }
        }

        // 3. Filter tokens with balance > 0
        return Object.values(balances)
            .filter(t => t.balance > 0n)
            .map(t => ({
                tokenAddress: t.tokenAddress,
                tokenName: t.tokenName,
                tokenSymbol: t.tokenSymbol,
                balance: Number(t.balance) / 10 ** t.tokenDecimal
            }));
    }






    console.log(allUserWallets);

    const [selectedSigAddress, setselectedSigAddress] = useState(null)


    const { data: nativeBalance } = useBalance({
        address: selectedSigAddress,
    })

    const [erc20Balances, setErc20Balances] = useState([])

    const getERC20balance = async () => {
        try {

            const tokens = await getERC20TokensHeldByContract(selectedSigAddress);
            // console.log(tokens);
            setErc20Balances(tokens)
            console.log(tokens);


        } catch (err) {
            setErc20Balances([])
        }
    }

    useEffect(() => {
        if (allUserWallets) {
            setselectedSigAddress(allUserWallets[0])
        }
    }, [allUserWallets])


    useEffect(() => {
        if (selectedSigAddress) {
            getERC20balance()
        }
    }, [selectedSigAddress])

    const { data: allAuthenticators } = useReadContract({
        abi: multisigWalletABI,
        address: selectedSigAddress,
        account: connectedaddress.address,
        functionName: 'getAuthenticators',
        watch: isLoading
    })

    console.log(allAuthenticators);




    console.log(nativeBalance);


    console.log("this is connected addr", connectedaddress.address);

    const [transactionRequest, setTransactionRequest] = useState({to:"",amount:0,token:""})
    console.log(transactionRequest);
    
    
    const createTransactionRequest=()=>{
         writeContract({
            abi: multisigWalletABI,
            address: selectedSigAddress,
            account:connectedaddress.address,
            functionName: 'createTransaction',
            args:[transactionRequest.to,parseEther(`${transactionRequest.amount}`),transactionRequest.token]
        })
    }

    return (
        <div >

            <h1 className="text-center">User MultiSig Wallets
            </h1>
            <div className="d-flex justify-content-center">
                <div class="dropdown-center ">
                    <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                        {selectedSigAddress ? selectedSigAddress : "Select Address"}
                    </button>
                    <ul class="dropdown-menu">
                        {allUserWallets?.map((e) => {
                            return <li onClick={() => setselectedSigAddress(e)} ><a class="dropdown-item" >{e}</a></li>
                        })}

                    </ul>
                </div>
            </div>
            <div className="container">
                <div className="d-flex align-items-center flex-column">
                    <span className=" display-2 fw-normal">{connectedaddress.address ? nativeBalance?.formatted : 0}</span>
                    <span className=" display-6 fw-normal">{nativeBalance?.symbol}</span>
                </div>
                <div className="d-flex justify-content-center my-2">
                    <button className="btn btn-outline-primary">Receive</button>
                    <button  data-bs-toggle="modal" data-bs-target="#exampleModal"  className="btn btn-outline-primary mx-2">Send</button>
                </div>
                <div className="mx-5">
                    <h5 className="my-2">Tokens</h5>
                    {erc20Balances.map(({ tokenName, balance, tokenSymbol }) =>
                        <div class="card" >

                            <div class="card-body">
                                <div className="d-flex justify-content-between">
                                    <h5 class="card-title">{tokenName}</h5>
                                    <div className="d-flex ">
                                        <h5 class="card-title mx-2">{balance}</h5>
                                        <h5 class="card-title">{tokenSymbol}</h5>
                                    </div>
                                </div>
                                {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                            </div>
                        </div>
                    )}


                </div>
                <div className="m-5">
                    <h5 className="my-2">Authenticators</h5>
                    {allAuthenticators?.map((e) => <div class="card my-2" >

                        <div class="card-body">
                            <div className="d-flex justify-content-between">
                                <h5 class="card-title">{e}</h5>

                            </div>
                            {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
                        </div>
                    </div>)}
                </div>
            </div>


            <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel">Send</h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <input onChange={({target:{value}})=>setTransactionRequest({...transactionRequest,token:value})} value={transactionRequest.token} placeholder="Token Address" type="text" className="form-control" />
                            <input onChange={({target:{value}})=>setTransactionRequest({...transactionRequest,amount:value})} value={transactionRequest.amount} placeholder="Token Amount" type="number" className="form-control my-2" />
                            <input  onChange={({target:{value}})=>setTransactionRequest({...transactionRequest,to:value})} value={transactionRequest.to} placeholder="Receiver Address"  type="text" className="form-control" />
                            


                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button onClick={()=>createTransactionRequest()} type="button"  class="btn btn-primary">Create</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default MultisigWallets;

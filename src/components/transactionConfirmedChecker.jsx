import { useReadContract } from 'wagmi'
import { multisigWalletABI } from '../contract/multisigwalletinfo'
export function useCheckTransaction({transactionID,address,isLoading,selectedSigAddress,connectedaddress}) {
    const { data: isTransactionConfirmed } = useReadContract({
        abi: multisigWalletABI,
        address: selectedSigAddress,
        account: connectedaddress.address,
        functionName: 'isConfirmed',
        args: [transactionID,address],
        watch: isLoading
    })

    return   isTransactionConfirmed
    
}
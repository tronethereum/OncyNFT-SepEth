// Direct ethers.js integration for robust wallet connections
// Use this alongside wagmi for better compatibility

import { useState, useCallback, useEffect } from 'react';
import { ethers } from 'ethers';

const SEPOLIA_CHAIN_ID = 11155111;
const SEPOLIA_CHAIN_ID_HEX = '0x' + SEPOLIA_CHAIN_ID.toString(16); // 0xaa36a7

interface WalletState {
  provider: ethers.providers.Web3Provider | null;
  signer: ethers.Signer | null;
  address: string | null;
  isConnected: boolean;
  chainId: number | null;
  isCorrectNetwork: boolean;
  error: string | null;
}

export function useDirectWallet() {
  const [state, setState] = useState<WalletState>({
    provider: null,
    signer: null,
    address: null,
    isConnected: false,
    chainId: null,
    isCorrectNetwork: false,
    error: null,
  });

  // Connect wallet with network validation
  const connect = useCallback(async () => {
    try {
      if (typeof window.ethereum === 'undefined') {
        setState((s) => ({
          ...s,
          error: 'MetaMask not installed. Please install MetaMask.',
        }));
        return false;
      }

      // Request accounts
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (!accounts || accounts.length === 0) {
        setState((s) => ({
          ...s,
          error: 'No accounts found. Please unlock MetaMask.',
        }));
        return false;
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();

      // Check and switch network if needed
      if (network.chainId !== SEPOLIA_CHAIN_ID) {
        try {
          // Try to switch network
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
          });
        } catch (switchError: any) {
          // Network doesn't exist, add it
          if (switchError.code === 4902) {
            try {
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [
                  {
                    chainId: SEPOLIA_CHAIN_ID_HEX,
                    chainName: 'Ethereum Sepolia',
                    nativeCurrency: {
                      name: 'ETH',
                      symbol: 'ETH',
                      decimals: 18,
                    },
                    rpcUrls: ['https://eth-sepolia.g.alchemy.com/v2/S1GhZjkPe21aDtz90LFXU'],
                    blockExplorerUrls: ['https://sepolia.etherscan.io'],
                  },
                ],
              });
            } catch (addError: any) {
              setState((s) => ({
                ...s,
                error: `Failed to add Sepolia network: ${addError.message}`,
              }));
              return false;
            }
          } else {
            setState((s) => ({
              ...s,
              error: `Failed to switch network: ${switchError.message}`,
            }));
            return false;
          }
        }

        // Re-fetch network after switching
        const newNetwork = await provider.getNetwork();
        setState({
          provider,
          signer,
          address,
          isConnected: true,
          chainId: newNetwork.chainId,
          isCorrectNetwork: newNetwork.chainId === SEPOLIA_CHAIN_ID,
          error: null,
        });
      } else {
        setState({
          provider,
          signer,
          address,
          isConnected: true,
          chainId: network.chainId,
          isCorrectNetwork: true,
          error: null,
        });
      }

      return true;
    } catch (error: any) {
      setState((s) => ({
        ...s,
        error: `Connection error: ${error.message}`,
      }));
      return false;
    }
  }, []);

  // Listen for account and chain changes
  useEffect(() => {
    if (typeof window.ethereum === 'undefined') return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setState({
          provider: null,
          signer: null,
          address: null,
          isConnected: false,
          chainId: null,
          isCorrectNetwork: false,
          error: 'Wallet disconnected',
        });
      } else {
        // Reconnect with new account
        connect();
      }
    };

    const handleChainChanged = () => {
      // Reload page to ensure state consistency
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum?.removeListener('chainChanged', handleChainChanged);
    };
  }, [connect]);

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window.ethereum === 'undefined') return;

      try {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts',
        });
        if (accounts.length > 0) {
          await connect();
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    };

    checkConnection();
  }, [connect]);

  return {
    ...state,
    connect,
    disconnect: useCallback(() => {
      setState({
        provider: null,
        signer: null,
        address: null,
        isConnected: false,
        chainId: null,
        isCorrectNetwork: false,
        error: null,
      });
    }, []),
  };
}

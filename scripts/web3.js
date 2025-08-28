function detectMetaMask() {
    if (typeof window.ethereum !== 'undefined' && window.ethereum.isMetaMask) {
        console.log('MetaMask is installed!');
        return true;
    }
    alert('MetaMask is not installed. Please install MetaMask to use this feature.');
    console.log('MetaMask is not installed.');
    return false;
}

let connectWallet = async () => {
    if (detectMetaMask()){
        try {
            const accounts = await window.ethereum.request({method: 'eth_requestAccounts'});
            console.log('Connected account:', accounts[0]);
            location.href = 'main.html'; 
            
        } catch (error) {
            console.error('Error connecting to MetaMask:', error);
            alert('Could not connect to MetaMask. Please try again.');
            
        }
    }
}
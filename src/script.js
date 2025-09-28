const logEl = document.getElementById('log');
function log(msg){ logEl.textContent += `\n${msg}`; }

let provider, signer, account;

async function connect(){
  if(!window.ethereum){ alert('Install MetaMask'); return; }
  provider = new ethers.BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  if(Number(network.chainId) !== CHAIN_ID){
    try{
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x'+CHAIN_ID.toString(16) }]
      });
    }catch(e){
      log('Please add/switch to Polygon Amoy in MetaMask.');
      return;
    }
  }
  const accounts = await provider.send('eth_requestAccounts', []);
  account = accounts[0];
  signer = await provider.getSigner();
  log('Connected: ' + account);
}

async function mint(){
  try{
    if(!CONTRACT_ADDRESS){ log('⚠️ Set CONTRACT_ADDRESS in src/config.js'); return; }
    if(!signer){ await connect(); }
    const tokenUri = document.getElementById('tokenUri').value.trim();
    const abi = [
      'function mintPrice() view returns (uint256)',
      'function mint(string tokenURI_) payable'
    ];
    const c = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
    const price = await c.mintPrice();
    log('Mint price: ' + ethers.formatEther(price) + ' MATIC');
    const tx = await c.mint(tokenUri, { value: price });
    log('Tx sent: ' + tx.hash);
    const rc = await tx.wait();
    log('✅ Minted in block ' + rc.blockNumber);
  }catch(err){
    log('Error: ' + (err?.message || err));
  }
}

document.getElementById('connectBtn').addEventListener('click', connect);
document.getElementById('mintMediaBtn').addEventListener('click', mint);
document.getElementById('mintAssetBtn').addEventListener('click', mint);

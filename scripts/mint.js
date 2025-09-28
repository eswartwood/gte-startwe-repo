require('dotenv').config();
const { ethers } = require('ethers');
const fs = require('fs');

async function main() {
  const [ , , arg ] = process.argv;
  const tokenURI = arg || 'ipfs://QmExample/metadata.json';
  const rpc = process.env.AMOY_RPC;
  const pk = process.env.PRIVATE_KEY;
  const contractAddress = process.env.CONTRACT_ADDRESS || '';

  if (!rpc || !pk || !contractAddress) {
    console.log('Set AMOY_RPC, PRIVATE_KEY, and CONTRACT_ADDRESS in your .env');
    process.exit(1);
  }

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(pk, provider);
  const abi = [
    'function mint(string tokenURI_) payable',
    'function mintPrice() view returns (uint256)'
  ];

  const c = new ethers.Contract(contractAddress, abi, wallet);
  const price = await c.mintPrice();
  console.log('Minting with price:', ethers.formatEther(price), 'MATIC', 'URI:', tokenURI);
  const tx = await c.mint(tokenURI, { value: price });
  console.log('Tx sent:', tx.hash);
  const receipt = await tx.wait();
  console.log('Mined in block', receipt.blockNumber);
}

main().catch(console.error);

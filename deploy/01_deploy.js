const hre = require('hardhat');

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log('Deploying with:', deployer.address);

  const mintPrice = hre.ethers.parseEther('0.01'); // testnet price
  const funds = deployer.address;

  const Factory = await hre.ethers.getContractFactory('GTEStarter');
  const contract = await Factory.deploy(mintPrice, funds);
  await contract.waitForDeployment();

  console.log('GTEStarter deployed to:', await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

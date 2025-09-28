// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import '@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol';
import '@openzeppelin/contracts/access/Ownable.sol';

/**
 * @title GTEStarter
 * @notice Minimal ERC721 with public mint for demonstration.
 */
contract GTEStarter is ERC721URIStorage, Ownable {
    uint256 public nextTokenId;
    uint256 public mintPrice;
    address public funds;

    constructor(uint256 _mintPrice, address _funds) ERC721('Global Token Exchange', 'GTE') Ownable(msg.sender) {
        mintPrice = _mintPrice;
        funds = _funds;
    }

    function setMintPrice(uint256 _price) external onlyOwner {
        mintPrice = _price;
    }

    function setFunds(address _funds) external onlyOwner {
        funds = _funds;
    }

    function mint(string memory tokenURI_) external payable {
        require(msg.value >= mintPrice, 'Insufficient mint fee');
        uint256 tokenId = ++nextTokenId;
        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, tokenURI_);
        if (msg.value > 0 && funds != address(0)) {
            (bool ok, ) = funds.call{value: msg.value}('');
            require(ok, 'funds xfer failed');
        }
    }
}

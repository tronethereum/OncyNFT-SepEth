// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title TieredNFTDrop
 * @dev ERC1155 NFT contract with tiered pricing system
 * Each tier has a different price and supply limit
 */
contract TieredNFTDrop is ERC1155, Ownable, ReentrancyGuard, Pausable {
    
    // Tier configuration
    struct Tier {
        uint256 maxSupply;
        uint256 price;
        uint256 minted;
    }
    
    // Mapping from tier ID to tier configuration
    mapping(uint256 => Tier) public tiers;
    
    // Base URI for metadata
    string private _baseURI;
    
    // Events
    event TierConfigured(uint256 indexed tierId, uint256 maxSupply, uint256 price);
    event NFTMinted(address indexed minter, uint256 indexed tierId, uint256 quantity, uint256 totalPrice);
    event BaseURIUpdated(string newBaseURI);
    event FundsWithdrawn(address indexed owner, uint256 amount);
    
    constructor(string memory baseURI_) ERC1155("") {
        _baseURI = baseURI_;
        
        // Configure all 8 tiers with specified pricing
        _configure(1, 5,   0.08 ether);
        _configure(2, 10,  0.07 ether);
        _configure(3, 15,  0.06 ether);
        _configure(4, 20,  0.05 ether);
        _configure(5, 30,  0.04 ether);
        _configure(6, 40,  0.03 ether);
        _configure(7, 80,  0.02 ether);
        _configure(8, 100, 0.01 ether);
    }
    
    /**
     * @dev Internal function to configure a tier
     */
    function _configure(uint256 tierId, uint256 maxSupply, uint256 price) internal {
        require(tierId > 0 && tierId <= 8, "Invalid tier ID");
        require(maxSupply > 0, "Max supply must be greater than 0");
        
        tiers[tierId] = Tier({
            maxSupply: maxSupply,
            price: price,
            minted: 0
        });
        
        emit TierConfigured(tierId, maxSupply, price);
    }
    
    /**
     * @dev Mint NFTs from a specific tier
     * @param tierId The tier to mint from (1-8)
     * @param quantity Number of NFTs to mint
     */
    function mint(uint256 tierId, uint256 quantity) external payable nonReentrant whenNotPaused {
        require(tierId > 0 && tierId <= 8, "Invalid tier ID");
        require(quantity > 0, "Quantity must be greater than 0");
        
        Tier storage tier = tiers[tierId];
        
        // Check supply
        require(tier.minted + quantity <= tier.maxSupply, "Exceeds max supply for this tier");
        
        // Check payment
        uint256 totalPrice = tier.price * quantity;
        require(msg.value >= totalPrice, "Insufficient payment");
        
        // Update minted count
        tier.minted += quantity;
        
        // Mint the NFTs
        _mint(msg.sender, tierId, quantity, "");
        
        // Refund excess payment
        if (msg.value > totalPrice) {
            payable(msg.sender).transfer(msg.value - totalPrice);
        }
        
        emit NFTMinted(msg.sender, tierId, quantity, totalPrice);
    }
    
    /**
     * @dev Get tier information
     */
    function getTierInfo(uint256 tierId) external view returns (
        uint256 maxSupply,
        uint256 price,
        uint256 minted,
        uint256 available
    ) {
        require(tierId > 0 && tierId <= 8, "Invalid tier ID");
        Tier memory tier = tiers[tierId];
        return (
            tier.maxSupply,
            tier.price,
            tier.minted,
            tier.maxSupply - tier.minted
        );
    }
    
    /**
     * @dev Get all tiers information at once
     */
    function getAllTiers() external view returns (
        uint256[] memory maxSupplies,
        uint256[] memory prices,
        uint256[] memory mintedCounts
    ) {
        maxSupplies = new uint256[](8);
        prices = new uint256[](8);
        mintedCounts = new uint256[](8);
        
        for (uint256 i = 1; i <= 8; i++) {
            Tier memory tier = tiers[i];
            maxSupplies[i - 1] = tier.maxSupply;
            prices[i - 1] = tier.price;
            mintedCounts[i - 1] = tier.minted;
        }
        
        return (maxSupplies, prices, mintedCounts);
    }
    
    /**
     * @dev Returns the URI for a given token ID
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        require(tokenId > 0 && tokenId <= 8, "Invalid token ID");
        return string(abi.encodePacked(_baseURI, "/", _toString(tokenId), ".json"));
    }
    
    /**
     * @dev Update base URI (only owner)
     */
    function setBaseURI(string memory newBaseURI) external onlyOwner {
        _baseURI = newBaseURI;
        emit BaseURIUpdated(newBaseURI);
    }
    
    /**
     * @dev Pause minting (only owner)
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause minting (only owner)
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Withdraw contract balance (only owner)
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        payable(owner()).transfer(balance);
        emit FundsWithdrawn(owner(), balance);
    }
    
    /**
     * @dev Convert uint256 to string
     */
    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) {
            return "0";
        }
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}

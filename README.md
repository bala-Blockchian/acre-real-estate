
## Project Summary: BlockAcre

**BlockAcre** is a decentralized real estate marketplace that uses smart contracts to manage property sales. By representing real estate as NFTs, the platform automates the escrow process, ensuring that the Seller, Buyer, Inspector, and Lender are all synchronized before a deed is transferred.

---

### Participant Roles

* **Seller**: Mints the property NFT and lists it for sale within the Escrow contract.
* **Buyer**: Selects a property and deposits the required "Earnest" money to begin the transaction.
* **Inspector**: Evaluates the property and updates the contract once the physical inspection has passed.
* **Lender**: Provides the remaining purchase funds and gives the final financial approval for the transaction.

---

### Transaction Flow

1. **Deployment & Minting**: The Seller deploys the Real Estate contract and mints properties as NFTs.
2. **Listing**: The Seller approves the Escrow contract to handle the NFT and lists the property with a specific price.
3. **Earnest Deposit**: The Buyer deposits a portion of the price into the Escrow contract.
4. **Verification**: The Inspector confirms the property's condition, and the Lender confirms the financing.
5. **Approvals**: All four parties (Buyer, Seller, Inspector, Lender) sign off on the sale through the contract.
6. **Finalization**: The Lender sends the remaining funds, the Seller receives the total payment, and the Buyer automatically receives the NFT deed.

---

### Technology Stack & Tools

* **Solidity**: Used for writing the core Smart Contracts and their respective tests.
* **Javascript**: Used for the React frontend and writing deployment/test scripts.
* **Hardhat**: The primary development framework for compiling, deploying, and testing.
* **Ethers.js**: The library used to interact with the Ethereum blockchain and smart contracts.
* **React.js**: The frontend framework used to build the user interface.

---

### Requirements For Initial Setup

* Install [NodeJS](https://nodejs.org/en/)

---

### Setting Up & Running the Project

#### 1. Clone/Download the Repository

#### 2. Install Dependencies

```bash
$ npm install

```

#### 3. Run Tests

```bash
$ npx hardhat test

```

#### 4. Start Hardhat Node

```bash
$ npx hardhat node

```

#### 5. Run Deployment Script

In a separate terminal, execute:

```bash
$ npx hardhat run ./scripts/deploy.js --network localhost

```

#### 6. Start Frontend

```bash
$ npm run start

```
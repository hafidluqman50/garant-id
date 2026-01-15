export const servicePassportAbi = [
  {
    "type": "constructor",
    "inputs": [{ "name": "idrxToken", "type": "address", "internalType": "address" }]
  },
  {
    "type": "function",
    "name": "idrx",
    "stateMutability": "view",
    "outputs": [{ "name": "", "type": "address", "internalType": "address" }],
    "inputs": []
  },
  {
    "type": "function",
    "name": "issuePassport",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "to", "type": "address", "internalType": "address" },
      { "name": "metadataURI", "type": "string", "internalType": "string" },
      { "name": "escrowAmount", "type": "uint256", "internalType": "uint256" }
    ],
    "outputs": [{ "name": "tokenId", "type": "uint256", "internalType": "uint256" }]
  },
  {
    "type": "function",
    "name": "logService",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "tokenId", "type": "uint256", "internalType": "uint256" },
      { "name": "note", "type": "string", "internalType": "string" }
    ],
    "outputs": []
  },
  {
    "type": "function",
    "name": "openClaim",
    "stateMutability": "nonpayable",
    "inputs": [{ "name": "tokenId", "type": "uint256", "internalType": "uint256" }],
    "outputs": []
  },
  {
    "type": "function",
    "name": "owner",
    "stateMutability": "view",
    "inputs": [],
    "outputs": [{ "name": "", "type": "address", "internalType": "address" }]
  },
  {
    "type": "function",
    "name": "ownerOf",
    "stateMutability": "view",
    "inputs": [{ "name": "tokenId", "type": "uint256", "internalType": "uint256" }],
    "outputs": [{ "name": "", "type": "address", "internalType": "address" }]
  },
  {
    "type": "function",
    "name": "passports",
    "stateMutability": "view",
    "inputs": [{ "name": "", "type": "uint256", "internalType": "uint256" }],
    "outputs": [
      { "name": "issuer", "type": "address", "internalType": "address" },
      { "name": "escrowAmount", "type": "uint256", "internalType": "uint256" },
      { "name": "status", "type": "uint8", "internalType": "enum ServicePassport.Status" },
      { "name": "metadataURI", "type": "string", "internalType": "string" }
    ]
  },
  {
    "type": "function",
    "name": "resolveClaim",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "tokenId", "type": "uint256", "internalType": "uint256" },
      { "name": "approveClaim", "type": "bool", "internalType": "bool" }
    ],
    "outputs": []
  },
  {
    "type": "function",
    "name": "serviceEvents",
    "stateMutability": "view",
    "inputs": [{ "name": "tokenId", "type": "uint256", "internalType": "uint256" }],
    "outputs": [
      {
        "components": [
          { "name": "timestamp", "type": "uint64", "internalType": "uint64" },
          { "name": "actor", "type": "address", "internalType": "address" },
          { "name": "note", "type": "string", "internalType": "string" }
        ],
        "name": "",
        "type": "tuple[]",
        "internalType": "struct ServicePassport.ServiceEvent[]"
      }
    ]
  },
  {
    "type": "function",
    "name": "tokenURI",
    "stateMutability": "view",
    "inputs": [{ "name": "tokenId", "type": "uint256", "internalType": "uint256" }],
    "outputs": [{ "name": "", "type": "string", "internalType": "string" }]
  }
] as const;

export type ServicePassportAbi = typeof servicePassportAbi;

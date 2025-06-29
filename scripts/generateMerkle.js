const { MerkleTree } = require("merkletreejs");
const keccak256 = require("keccak256");

const addresses = ["Address to be entered by you"];

const leaves = addresses.map((addr) => keccak256(addr));
const tree = new MerkleTree(leaves, keccak256, { sortPairs: true });
const root = tree.getHexRoot();
const proof = tree.getHexProof(leaves[0]);

console.log("Merkle Root:", root);
console.log("Proof for address[0]:", proof);

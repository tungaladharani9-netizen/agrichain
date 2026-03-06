import { Aptos, AptosConfig } from "@aptos-labs/ts-sdk";

const config = new AptosConfig({ 
  network: import.meta.env.VITE_APP_NETWORK || "TESTNET"
});
export const aptosClient = new Aptos(config);
import { toNano, } from '@ton/core';
import * as fs from 'fs';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { NetworkProvider } from '@ton/blueprint';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';
import { readFileSync } from "fs";
import { TonClient4 } from '@ton/ton';



export async function run(provider: NetworkProvider) {


    let mnemonics = await mnemonicNew();
    fs.writeFileSync("secret.txt", mnemonics.toLocaleString());
    let pair = await mnemonicToWalletKey(mnemonics);
    
    const threeTokenWallet = provider.open(await ThreeTokenWallet.fromInit());

    const USDTAddress = await threeTokenWallet.getGetUsdtAddress()
    console.log(`USDT Address - ${USDTAddress}`);

    const AgaricAddress = await threeTokenWallet.getGetAgaricAddress()
    console.log(`Agaric Address - ${AgaricAddress}`);

    const AgaricBalance = await threeTokenWallet.getGetAgaricBalance()
    console.log(`Agaric Balance - ${AgaricBalance}`);


    //const contractAddress = await threeTokenWallet.GetContractAddress();
    //console.log(`contract Address - ${contractAddress}`);

}
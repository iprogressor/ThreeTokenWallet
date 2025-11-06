import { toNano, Address } from '@ton/core';
import * as fs from 'fs';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { NetworkProvider } from '@ton/blueprint';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';
import { readFileSync } from "fs";
import { TonClient4 } from '@ton/ton';



export async function run(provider: NetworkProvider) {
    
    const threeTokenWallet = provider.open(ThreeTokenWallet.fromAddress(Address.parse('kQBjg8vnSS7Uy1BO18wpe8VZl4xB9W4ZLgwNZRw4dFxW7H4_')));

    await threeTokenWallet.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        {
            $$type: 'SetAddress',
            JettonAddress: Address.parse('kQDeS0mLIOHJPNIF1yvvO7jRZ5pKtsKK20GpgSrMH3CMPm8q')
        }
    );

}


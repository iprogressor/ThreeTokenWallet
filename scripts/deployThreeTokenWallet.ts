import { toNano } from '@ton/core';
import * as fs from 'fs';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { NetworkProvider } from '@ton/blueprint';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';

export async function run(provider: NetworkProvider) {

    let mnemonics = await mnemonicNew();
    fs.writeFileSync("secret.txt", mnemonics.toLocaleString());
    let pair = await mnemonicToWalletKey(mnemonics);

    //const threeTokenWallet = provider.open(await ThreeTokenWallet.fromInit(BigInt('0x' + pair.publicKey.toString("hex"))));
    const threeTokenWallet = provider.open(await ThreeTokenWallet.fromInit());

    await threeTokenWallet.send(
        provider.sender(),
        {
            value: toNano('0.05'),
        },
        {
            $$type: 'Deploy',
            queryId: 0n,
        }
    );

    await provider.waitForDeploy(threeTokenWallet.address);

    // run methods on `threeTokenWallet`
}

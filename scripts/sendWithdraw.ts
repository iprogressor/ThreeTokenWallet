import { toNano } from '@ton/core';
import * as fs from 'fs';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { NetworkProvider } from '@ton/blueprint';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';



export async function run(provider: NetworkProvider, args: string[]) {
    const ui = provider.ui();

    const address = Address.parse(args.length > 0 ? args[0] : await ui.input('Smc address'));

    const THWAll = provider.open(ThreeTokenWallet.createFromAddress(address));

    const balanceBefore = await SKnife.getBalance();

    await SKnife.sendWithdraw(provider.sender(),{
        amount: toNano('0.1'),
        value: toNano('0.05')    
    });

    let balanceAfter = await SKnife.getBalance();

    let attempt = 1;
    while (balanceAfter === balanceBefore) {
        ui.setActionPrompt(`Attempt ${attempt}`);
        await sleep(2000);
        balanceAfter = await SKnife.getBalance();
        attempt++;
    }

    ui.clearActionPrompt();
    ui.write('Withdraw have done successfully!');
}
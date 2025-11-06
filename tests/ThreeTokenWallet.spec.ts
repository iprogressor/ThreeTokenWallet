import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { toNano } from '@ton/core';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';
import '@ton/test-utils';

describe('ThreeTokenWallet', () => {
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let threeTokenWallet: SandboxContract<ThreeTokenWallet>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        let mnemonics = await mnemonicNew();
        let pair = await mnemonicToWalletKey(mnemonics);

        threeTokenWallet = blockchain.openContract(await ThreeTokenWallet.fromInit());

        deployer = await blockchain.treasury('deployer');

        const deployResult = await threeTokenWallet.send(
            deployer.getSender(),
            {
                value: toNano('0.05'),
            },
            {
                $$type: 'Deploy',
                queryId: 0n,
            }
        );

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: threeTokenWallet.address,
            success: true,
        });
    });


    it('should block withdraw if message is not from the contract owner', async () => {
        const attacker = await blockchain.treasury('attacker');

        const withdrawResult = await threeTokenWallet.send(
            attacker.getSender(),
            {
                value: toNano('0.05'),
            },
            {
                $$type: 'Withdraw',
                queryId: 1n,
                // Additional withdraw parameters can be added here if needed
            }
        );

        expect(withdrawResult.transactions).toHaveTransaction({
            from: attacker.address,
            to: threeTokenWallet.address,
            success: false,
        });
    });
});

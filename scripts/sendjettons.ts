import { toNano, Address } from '@ton/core';
import * as fs from 'fs';
import { ThreeTokenWallet } from '../wrappers/ThreeTokenWallet';
import { NetworkProvider } from '@ton/blueprint';
import { mnemonicNew, sign,mnemonicToWalletKey } from '@ton/crypto';
import { readFileSync } from "fs";
import { TonClient4 } from '@ton/ton';

import { getHttpEndpoint } from "@orbs-network/ton-access";
//import { mnemonicToWalletKey } from "@ton/crypto";
import { WalletContractV4,WalletContractV3R2, TonClient, fromNano } from "@ton/ton";




export async function run(provider: NetworkProvider) {
  // open wallet v4 (notice the correct wallet version here)
  const mnemonic = "slush bonus patch reopen chat junk earth shell fence blue library tumble monitor dune parent fix solve rug memory rural pyramid repair seven pattern";
  const mnemonic_testnet = "grant hamster wood acquire slab sting evolve canvas pitch clock fox company slim require still knock hub chalk heart inform knee cliff suggest black";
  const key = await mnemonicToWalletKey(mnemonic_testnet.split(" "));
  const wallet = WalletContractV3R2.create({ publicKey: key.publicKey, workchain: 0 });

  // initialize ton rpc client on testnet
  const endpoint = await getHttpEndpoint({ network: "testnet" });
  const client = new TonClient({ endpoint });

    // print wallet address
  console.log(wallet.address.toString({ testOnly: true }));

  // query balance from chain
  const balance = await client.getBalance(wallet.address);
  console.log("balance:", fromNano(balance));

  // query seqno from chain
  const walletContract = client.open(wallet);
  const seqno = await walletContract.getSeqno();
  console.log("seqno:", seqno);

    await client.open(wallet).send({
        value: toNano('0.05'),
        body: {
            $$type: 'Withdraw',
            jetton_type: 0,
            amount: 1n,
            jetton_recipient: Address.parse('kQDeS0mLIOHJPNIF1yvvO7jRZ5pKtsKK20GpgSrMH3CMPm8q')
        }
    });

}
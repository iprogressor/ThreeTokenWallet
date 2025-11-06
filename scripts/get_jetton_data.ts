import { Address, toNano, beginCell } from '@ton/core';
import { compile, NetworkProvider } from '@ton/blueprint';
import { TonClient, JettonMaster } from '@ton/ton';

/*
export async function run(provider: NetworkProvider) {
    const proxy = provider.open(Proxy.createFromConfig({
        owner: Address.parse('0QD-VHGK7LNGAO4VNdZecwf21Fb1lUPX7wPzKRamaHAqQPwy')
    }, await compile('Proxy')));

    await proxy.sendDeploy(provider.sender(), toNano('0.05'));

    await provider.waitForDeploy(proxy.address);

    // run methods on `proxy`
}
*//*
export async function run() {
const client = new TonClient({
    endpoint: 'https://toncenter.com/api/v2/jsonRPC',
});

const jettonMasterAddress = Address.parse('kQD0GKBM8ZbryVk2aESmzfU6b9b_8era_IkvBSELujFZPsyy') // for example EQBlqsm144Dq6SjbPI4jjZvA1hqTIP3CvHovbIfW_t-SCALE
const userAddress = Address.parse('0QD-VHGK7LNGAO4VNdZecwf21Fb1lUPX7wPzKRamaHAqQPwy')

const jettonMaster = client.open(JettonMaster.create(jettonMasterAddress))
console.log(await jettonMaster.getWalletAddress(userAddress))
}

*/

export async function run(provider: NetworkProvider) {
    // Create Client
    const client = new TonClient({
      endpoint: "https://toncenter.com/api/v2/jsonRPC",
    });
  
    // Call get method
    const result = await client.runMethod(
      Address.parse("kQB6Xg_o0UgZ9aIykpKewedPSrYlR6oizWs6hhm51au8xYcR"),
      "get_agaric_balance"
    );
    const total = result.stack.readNumber();
    console.log("Total:", total);
  }

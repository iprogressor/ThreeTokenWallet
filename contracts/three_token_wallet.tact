// Пишем контракт, который хранит три валюты, TON, USDT (тоновский) и еще какой то jetton
// Может: менять адрес владельца, получать, переводить монеты, отправлять монеты владельцу.
import "@stdlib/deploy";

message NewOwner {
    NewOwner: Address;
}

message Withdraw {
    jetton_type: Bool; //1 for USDT , 0 for Agaric
    amount: Int as coins;
    jetton_recipient: Address;
}

message SetAddress{
    JettonAddress: Address;
}


message(0xf8a7ea5) JettonTransfer {
    queryId: Int as uint64;
    amount: Int as coins;
    destination: Address;
    responseDestination: Address?;
    customPayload: Cell? = null;
    forwardTonAmount: Int as coins;
    forwardPayload: Slice as remaining;
}
    
contract ThreeTokenWallet with Deployable {

    owner: Address;

    USDTMasterAddress: Address;
    USDTJettonAddress: Address;
    USDTbalance: Int as uint256;
    
    AgaricMasterAddress: Address;
    AgaricJettonAddress: Address;
    AgaricBalance: Int as uint256;

    init() {
        self.owner = sender();
        self.USDTJettonAddress = newAddress(0, 0);
        self.USDTMasterAddress = address("kQD0GKBM8ZbryVk2aESmzfU6b9b_8era_IkvBSELujFZPsyy"); //TEST  usdt master address
        self.USDTbalance = 0;
        self.AgaricMasterAddress = address("EQDxLTC1RLtis6UK9JiAYr0bVmVTlfi8-MSdlUq1_bbRboNX"); //  TEST Инициализируем пустым адресом
        self.AgaricJettonAddress = newAddress(0, 0);// Инициализируем пустым адресом
        self.AgaricBalance = 0;
    }

    receive() {}
    receive(str: String) {}

    receive(msg: NewOwner){        
        let ctx: Context = context();
        require(self.owner == ctx.sender, "Invalid sender");
        self.owner = msg.NewOwner;
    }
/* потом
    receive("find_usdt_address") {
        // Отправляем запрос на мастер контракт жетона
        send(SendParameters{
            to: self.USDTMasterAddress, // Адрес мастер контракта
            value: ton("0.02"), // Достаточная сумма для оплаты газа
            mode: SendRemainingValue + SendIgnoreErrors,
            body: beginCell()
                .storeUint(0x2c76b973, 32) // op для get_wallet_address
                .storeAddress(myAddress()) // Адрес текущего контракта
                .endCell()
        });
    }
*/

    receive("find_agaric_address") {
        // Отправляем запрос на мастер контракт жетона
        send(SendParameters{
            to: self.AgaricMasterAddress, // Адрес мастер контракта
            value: ton("0.02"), // Достаточная сумма для оплаты газа
            mode: SendRemainingValue + SendIgnoreErrors,
            body: beginCell()
                .storeUint(0x2c76b973, 32) // op для get_wallet_address
                .storeAddress(myAddress()) // Адрес текущего контракта
                .endCell()
        });
    }


    receive(msg: Withdraw) {
        
        let ctx: Context = context();
        require(self.owner == ctx.sender, "Only the owner can perform this action");

        let JettonAddress: Address = newAddress(0, 0); // Initialize with a default value

        if (msg.jetton_type)
            {
                JettonAddress = self.USDTJettonAddress;
            }
        else
            {
                JettonAddress = self.AgaricJettonAddress;
            }
            
        let query_id: Int = now(); 

        send(SendParameters {
            to: JettonAddress,
            value: ton("0.05"),
            body: JettonTransfer {
                // Unique identifier used to trace transactions across multiple contracts
                queryId: query_id,
                // Jetton amount to transfer
                amount: msg.amount,
                // Where to transfer Jettons:
                // this is the address of the Jetton wallet
                // owner and not the Jetton wallet itself
                destination: msg.jetton_recipient,
                // Where to send a confirmation notice of a successful transfer
                // and the remainder of the incoming message value
                responseDestination: msg.jetton_recipient,
                // Can be used for custom logic of the Jettons themselves,
                // or set to null otherwise
                customPayload: null,
                // Amount to transfer with JettonTransferNotification,
                // which is needed for the execution of custom logic
                forwardTonAmount: 1, // if it's 0, the notification won't be sent!
                // Compile-time way of expressing:
                //     beginCell().storeUint(0xF, 4).endCell().beginParse()
                // For more complicated transfers, adjust accordingly
                forwardPayload: rawSlice("F")
            }.toCell(),
        });
    }


    receive(slice: Slice) {
        let op = slice.loadUint(32);
        if (op == 0x2c76b973) {
            let receivedAddress = slice.loadAddress();
            if (receivedAddress != address("")) {
                // Проверяем, от какого мастер-контракта пришел ответ
                let sender = context().sender; // Получаем адрес отправителя
                if (sender == self.USDTMasterAddress) {
                    self.USDTJettonAddress = receivedAddress;
                } else if (sender == self.AgaricMasterAddress) {
                    self.AgaricJettonAddress = receivedAddress;
                } else {
                    throw(103); // Выбрасываем ошибку, если отправитель неизвестен
                }
            } else {
                throw(101);
            }
        } else {
            throw(102);
        }
    }



    receive(msg:SetAddress) {

        self.AgaricJettonAddress = msg.JettonAddress;
    }



    get fun get_usdt_address(): Address{
        return self.USDTJettonAddress;
    }

    get fun get_usdt_balance(): Int{
        return self.USDTbalance;
    }

    get fun get_agaric_address(): Address{
        return self.AgaricJettonAddress;
    }
/* так не работает
    get fun get_agaric_balance(): Int{

        // Send a request to the Agaric Jetton wallet to get wallet data
        send(SendParameters{
            to: self.AgaricJettonAddress, // Address of the Agaric Jetton wallet
            value: ton("0.02"), // Sufficient amount to cover gas fees
            mode: SendRemainingValue + SendIgnoreErrors,
            body: beginCell()
            .storeUint(0x7362d09c, 32) // op for get_wallet_data
            .endCell()
        });


        return self.AgaricBalance;
    }
*/
}
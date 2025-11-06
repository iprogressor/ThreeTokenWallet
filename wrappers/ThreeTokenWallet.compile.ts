import { CompilerConfig } from '@ton/blueprint';

export const compile: CompilerConfig = {
    lang: 'tact',
    target: 'contracts/three_token_wallet.tact',
    options: {
        debug: true,
    },
};

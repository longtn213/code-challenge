import React, { useMemo } from "react";

type Blockchain =
    | "Osmosis"
    | "Ethereum"
    | "Arbitrum"
    | "Zilliqa"
    | "Neo";

interface WalletBalance {
    currency: string;
    amount: number;
    blockchain: Blockchain;
}

interface FormattedWalletBalance extends WalletBalance {
    formatted: string;
}

interface Props {
    className?: string;
    children?: React.ReactNode;
}

const PRIORITY_MAP: Record<Blockchain, number> = {
    Osmosis: 100,
    Ethereum: 50,
    Arbitrum: 30,
    Zilliqa: 20,
    Neo: 20,
};

const getPriority = (blockchain: Blockchain): number => {
    return PRIORITY_MAP[blockchain] ?? -99;
};

const WalletPage = ({ className }: Props) => {
    const balances = useWalletBalances();
    const prices = usePrices();

    const formattedBalances: FormattedWalletBalance[] = useMemo(() => {
        return balances
            .map((balance) => ({
                ...balance,
                priority: getPriority(balance.blockchain),
            }))
            .filter(
                (balance) => balance.priority > -99 && balance.amount > 0
            )
            .sort((a, b) => b.priority - a.priority)
            .map(({ priority, ...rest }) => ({
                ...rest,
                formatted: rest.amount.toFixed(2),
            }));
    }, [balances]);

    return (
        <div className={className}>
            {formattedBalances.map((balance) => {
                const usdValue =
                    (prices?.[balance.currency] ?? 0) * balance.amount;

                return (
                    <WalletRow
                        key={balance.currency}
                        amount={balance.amount}
                        usdValue={usdValue}
                        formattedAmount={balance.formatted}
                    />
                );
            })}
        </div>
    );
};

export default WalletPage;

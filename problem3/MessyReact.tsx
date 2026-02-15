interface WalletBalance {
    currency: string;
    amount: number;
}

// don't best practice : FormattedWalletBalance should extend WalletBalance
interface FormattedWalletBalance {
    currency: string;
    amount: number;
    formatted: string;
}
// BoxProps is not imported or defined → TypeScript error
interface Props extends BoxProps {

}
const WalletPage: React.FC<Props> = (props: Props) => {
    // Not an error because React.FC automatically includes children in Props
    const { children, ...rest } = props;
    // Don't use classes directly useWalletBalances
    const balances = useWalletBalances();
    // Don't use classes directly usePrices'
    const prices = usePrices();

    // Using `any` removes type safety.
    // Should use a union type or enum instead.
    const getPriority = (blockchain: any): number => {
        switch (blockchain) {
            case 'Osmosis':
                return 100
            case 'Ethereum':
                return 50
            case 'Arbitrum':
                return 30
            case 'Zilliqa':
                return 20
            case 'Neo':
                return 20
            default:
                return -99
        }
    }
    // Don't import useMemo directly react
    const sortedBalances = useMemo(() => {
        return balances.filter((balance: WalletBalance) => {
            // WalletBalance does not contain `blockchain` field → TypeScript error
            const balancePriority = getPriority(balance.blockchain);

            // Don't variable lhsPriority. Need to use balancePriority
            // Wrong logic
            // Currently keeps balances with amount <= 0.
            // Should likely keep balances with amount > 0.
            if (lhsPriority > -99) {
                if (balance.amount <= 0) {
                    return true;
                }
            }
            return false
        }).sort((lhs: WalletBalance, rhs: WalletBalance) => {
            // WalletBalance does not contain `blockchain` field → TypeScript error
            const leftPriority = getPriority(lhs.blockchain);
            const rightPriority = getPriority(rhs.blockchain);
            if (leftPriority > rightPriority) {
                return -1;
            } else if (rightPriority > leftPriority) {
                return 1;
            }
            // Must return 0 when equal to avoid undefined comparator result
            return 0;
        });
        //`prices` is included in dependency array but not used in this memo
        // Causes unnecessary recalculation
    }, [balances, prices]);

    // This variable is never used later → dead code
    const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
        return {
            ...balance,
            formatted: balance.amount.toFixed()
        }
    })

    const rows = sortedBalances.map((balance: FormattedWalletBalance, index: number) => {
        //  Type mismatch:
        // sortedBalances contains WalletBalance,
        // but here it's typed as FormattedWalletBalance
        // `formatted` property does not exist

        // May crash if prices is undefined
        const usdValue = prices[balance.currency] * balance.amount;
        return (
            // WalletRow is not imported → TS2304
            <WalletRow
                // TS2304: Cannot find name classes
                className={classes.row}

                // Using index as key is a React anti-pattern.
                // Can cause incorrect reconciliation if list changes.
                key={index}
                amount={balance.amount}
                usdValue={usdValue}
                // `formatted` does not exist on WalletBalance
                formattedAmount={balance.formatted}
            />
        )
    })

    return (
        <div {...rest}>
            {rows}
        </div>
    )
}
import {useState, useMemo, useEffect} from "react";
import { usePrices } from "../hooks/usePrices";
import {calculateSwap} from "../services/calculateSwap.ts";
import TokenSelect from "./TokenSelect.tsx";

export default function SwapForm() {
    const { tokens, loading, error } = usePrices();

    const [amount, setAmount] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const fromToken = tokens.find((t) => t.currency === from);
    const toToken = tokens.find((t) => t.currency === to);
    const numericAmount = Number(amount);

    const result = useMemo(() => {
        if (!fromToken || !toToken) return 0;
        return calculateSwap(numericAmount, fromToken.price, toToken.price);
    }, [amount, fromToken, toToken]);

    const handleSwapDirection = () => {
        setFrom(to);
        setTo(from);
        setSuccess(false);
    };

    const handleSubmit = async () => {
        if (!amount || from === to) return;

        setSubmitting(true);
        await new Promise((r) => setTimeout(r, 1500));
        setSubmitting(false);
        setSuccess(true);
    };

    useEffect(() => {
        setSuccess(false);
    }, [amount, from, to]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="card">
            <h2>Currency Swap</h2>

            <div className="input-group">
                <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => {
                        const val = e.target.value;

                        if (/^\d*\.?\d*$/.test(val)) {
                            setAmount(val);
                            setSuccess(false);
                        }
                    }}
                />
                {numericAmount <= 0 && amount !== "" && (
                    <p className="error">Amount must be greater than 0</p>
                )}
            </div>

            <div className="swap-row">
                <TokenSelect
                    tokens={tokens}
                    value={from}
                    onChange={(val) => {
                        setFrom(val);
                        setSuccess(false);
                    }}
                />

                <button
                    className="swap-button"
                    onClick={handleSwapDirection}
                    type="button"
                >
                    <img
                        src="/icons/swap-vertical-svgrepo-com.svg"
                        alt="Swap"
                        className="swap-icon"
                    />
                </button>

                <TokenSelect
                    tokens={tokens}
                    value={to}
                    onChange={(val) => {
                        setTo(val);
                        setSuccess(false);
                    }}
                />
            </div>

            {from === to && from && (
                <p className="error">Cannot swap same token</p>
            )}

            <div className="result">
                Result: {result.toFixed(6)} {to}
            </div>

            <button
                className="submit-btn"
                disabled={
                    !amount ||
                    numericAmount <= 0 ||
                    !from ||
                    !to ||
                    from === to
                }
                onClick={handleSubmit}
            >
                {submitting ? "Swapping..." : "Swap"}
            </button>
                {success && <p className="success">Swap completed successfully</p>}

        </div>
    );

}

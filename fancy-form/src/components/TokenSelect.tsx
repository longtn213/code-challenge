import { useState, useRef, useEffect } from "react";
import type { PriceResponse } from "../types/price";

interface Props {
    tokens: PriceResponse[];
    value: string;
    onChange: (val: string) => void;
}

export default function TokenSelect({ tokens, value, onChange }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Close dropdown when click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // 🔥 Lock body scroll when dropdown open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    const selectedToken = tokens.find((t) => t.currency === value);

    return (
        <div className="token-select" ref={ref}>
            <div className="selected" onClick={() => setOpen(!open)}>
                {selectedToken ? (
                    <>
                        <div className="selected-left">
                            <img
                                src={`/tokens/${selectedToken.currency}.svg`}
                                alt={selectedToken.currency}
                                className="token-icon"
                            />
                            <span>{selectedToken.currency}</span>
                        </div>
                        <span className="arrow">▼</span>
                    </>
                ) : (
                    <span>Select</span>
                )}
            </div>

            {open && (
                <div className="dropdown">
                    {tokens.map((token) => (
                        <div
                            key={token.currency}
                            className="dropdown-item"
                            onClick={() => {
                                onChange(token.currency);
                                setOpen(false);
                            }}
                        >
                            <img
                                src={`/tokens/${token.currency}.svg`}
                                alt={token.currency}
                                className="token-icon"
                            />
                            <span>{token.currency}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

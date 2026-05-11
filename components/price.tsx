import clsx from "clsx";

// Environment-driven defaults (use NEXT_PUBLIC_ prefix for client visibility)
const DEFAULT_DISPLAY_CURRENCY = process.env.NEXT_PUBLIC_DISPLAY_CURRENCY || "INR";
const USD_TO_INR = parseFloat(process.env.NEXT_PUBLIC_USD_TO_INR || "83");
const PRICE_MARGIN_PERCENT = parseFloat(process.env.NEXT_PUBLIC_PRICE_MARGIN || "20");

const Price = ({
  amount,
  className,
  currencyCode = "USD",
  currencyCodeClassName,
}: {
  amount: string;
  className?: string;
  currencyCode: string;
  currencyCodeClassName?: string;
} & React.ComponentProps<"p">) => {
  // base numeric amount from the source (usually USD)
  const base = parseFloat(amount) || 0;

  // convert USD -> display currency if needed
  let displayAmount = base;
  let displayCurrency = currencyCode;

  if (currencyCode === "USD" && DEFAULT_DISPLAY_CURRENCY === "INR") {
    displayAmount = base * USD_TO_INR;
    displayCurrency = "INR";
  }

  // apply margin (e.g., markup percentage)
  const marginMultiplier = 1 + (isNaN(PRICE_MARGIN_PERCENT) ? 0 : PRICE_MARGIN_PERCENT / 100);
  displayAmount = displayAmount * marginMultiplier;

  const formatted = new Intl.NumberFormat(DEFAULT_DISPLAY_CURRENCY === "INR" ? "en-IN" : undefined, {
    style: "currency",
    currency: displayCurrency,
    currencyDisplay: "narrowSymbol",
  }).format(displayAmount);

  return (
    <p suppressHydrationWarning={true} className={className}>
      {formatted}
      <span className={clsx("ml-1 inline", currencyCodeClassName)}>{`${displayCurrency}`}</span>
    </p>
  );
};

export default Price;

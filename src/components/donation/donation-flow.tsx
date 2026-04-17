"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, CreditCard, HeartHandshake, LockKeyhole, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { donationPresets } from "@/lib/site";
import type { DonationCause, DonationCurrency, DonationFrequency, DonationProvider } from "@/lib/types";
import { donationRequestSchema, providerSupportsCurrency } from "@/lib/payments/schema";
import { cn } from "@/lib/utils";

const causes: { value: DonationCause; label: string }[] = [
  { value: "general", label: "General ministry support" },
  { value: "free-books", label: "Free books distribution" },
  { value: "media-ministry", label: "Media ministry" },
  { value: "broadcasts", label: "Broadcasts" },
  { value: "crusades", label: "Crusades and events" },
];

const currencies: DonationCurrency[] = ["USD", "GBP", "KES", "EUR", "CAD"];
const providers: { value: DonationProvider; label: string; icon: React.ElementType }[] = [
  { value: "stripe", label: "Card / Wallet", icon: CreditCard },
  { value: "paypal", label: "PayPal", icon: CreditCard },
  { value: "mpesa", label: "M-Pesa", icon: Smartphone },
];

export function DonationFlow() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(25);
  const [currency, setCurrency] = useState<DonationCurrency>("USD");
  const [frequency, setFrequency] = useState<DonationFrequency>("monthly");
  const [cause, setCause] = useState<DonationCause>("free-books");
  const [provider, setProvider] = useState<DonationProvider>("stripe");
  const [donor, setDonor] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "Kenya",
    phone: "",
    createAccount: false,
    subscribeDevotional: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const selectedPreset = useMemo(
    () => donationPresets.find((preset) => preset.amount === amount),
    [amount]
  );

  function setCurrencyAndProvider(value: DonationCurrency) {
    setCurrency(value);
    if (value === "KES") {
      setProvider("mpesa");
    } else if (provider === "mpesa") {
      setProvider("stripe");
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const payload = {
      amount,
      currency,
      frequency,
      cause,
      provider,
      campaignSlug: cause === "free-books" ? "free-books-global" : undefined,
      donor,
    };

    const parsed = donationRequestSchema.safeParse(payload);
    if (!parsed.success) {
      setStatus("error");
      setMessage("Please complete the required giving details.");
      return;
    }

    const response = await fetch("/api/donations/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    const result = (await response.json()) as {
      redirectUrl?: string;
      message?: string;
      error?: string;
    };

    if (!response.ok) {
      setStatus("error");
      setMessage(result.error || "We could not start the giving flow. Please try again.");
      return;
    }

    setStatus("success");
    setMessage(result.message || "Your giving request is ready.");

    if (result.redirectUrl) {
      window.location.href = result.redirectUrl;
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-6 rounded-lg border border-rcm-border bg-white p-5 md:p-8">
      <ol className="grid gap-3 md:grid-cols-3">
        {["Amount", "Info", "Payment"].map((label, index) => (
          <li
            key={label}
            className={cn(
              "flex items-center gap-3 rounded-md border px-4 py-3 text-sm font-bold",
              step === index + 1
                ? "border-rcm-gold bg-rcm-ivory text-rcm-navy"
                : "border-rcm-border text-rcm-fog"
            )}
          >
            <span className="data-font grid size-7 place-items-center rounded-full bg-white">
              {index + 1}
            </span>
            {label}
          </li>
        ))}
      </ol>

      {step === 1 ? (
        <section className="grid gap-6">
          <div>
            <p className="eyebrow">Gift selection</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-rcm-navy">
              Partner in free Gospel distribution
            </h2>
            <p className="mt-3 text-rcm-fog">
              Your gift helps fund free books, broadcasts, devotionals, healing
              school access, and resource distribution for people who receive
              without a paywall.
            </p>
          </div>

          <Tabs value={frequency} onValueChange={(value) => setFrequency(value as DonationFrequency)}>
            <TabsList className="grid w-full grid-cols-2 bg-rcm-ivory">
              <TabsTrigger value="once">Give Once</TabsTrigger>
              <TabsTrigger value="monthly">Give Monthly</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {donationPresets.map((preset) => (
              <button
                key={preset.amount}
                type="button"
                onClick={() => setAmount(preset.amount)}
                className={cn(
                  "min-h-32 rounded-lg border p-4 text-left transition",
                  amount === preset.amount
                    ? "border-rcm-gold bg-rcm-ivory"
                    : "border-rcm-border bg-white hover:border-rcm-gold"
                )}
              >
                <span className="data-font text-3xl font-bold text-rcm-navy">
                  {currency} {preset.amount}
                </span>
                <span className="mt-3 block text-sm text-rcm-fog">{preset.impact}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Custom amount
              <Input
                type="number"
                min={1}
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
              />
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Currency
              <Select value={currency} onValueChange={(value) => setCurrencyAndProvider(value as DonationCurrency)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Cause
              <Select value={cause} onValueChange={(value) => setCause(value as DonationCause)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {causes.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
          </div>

          {selectedPreset ? (
            <p className="rounded-md bg-rcm-ivory p-4 text-sm text-rcm-charcoal">
              Impact note: {selectedPreset.impact}
            </p>
          ) : null}
          <Button type="button" onClick={() => setStep(2)} className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
            Continue to donor info
          </Button>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="grid gap-5">
          <div>
            <p className="eyebrow">Donor details</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-rcm-navy">
              We only ask for what is needed
            </h2>
            <p className="mt-3 text-rcm-fog">
              These details help confirm your gift and send a receipt. Account
              creation and devotional updates are optional and never pre-selected.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 font-semibold text-rcm-navy">
              First name
              <Input
                name="firstName"
                required
                value={donor.firstName}
                onChange={(event) => setDonor((current) => ({ ...current, firstName: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Last name
              <Input
                name="lastName"
                required
                value={donor.lastName}
                onChange={(event) => setDonor((current) => ({ ...current, lastName: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Email
              <Input
                name="email"
                type="email"
                required
                value={donor.email}
                onChange={(event) => setDonor((current) => ({ ...current, email: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy">
              Country
              <Input
                name="country"
                required
                placeholder="Kenya"
                value={donor.country}
                onChange={(event) => setDonor((current) => ({ ...current, country: event.target.value }))}
              />
            </label>
            <label className="grid gap-2 font-semibold text-rcm-navy md:col-span-2">
              Phone {provider === "mpesa" ? "(required for M-Pesa)" : "(optional)"}
              <Input
                name="phone"
                type="tel"
                required={provider === "mpesa"}
                placeholder="+254..."
                value={donor.phone}
                onChange={(event) => setDonor((current) => ({ ...current, phone: event.target.value }))}
              />
            </label>
          </div>
          <div className="grid gap-3 rounded-md bg-rcm-ivory p-4 text-sm text-rcm-fog">
            <label className="flex items-start gap-3">
              <input
                name="createAccount"
                type="checkbox"
                className="mt-1 size-4"
                checked={donor.createAccount}
                onChange={(event) => setDonor((current) => ({ ...current, createAccount: event.target.checked }))}
              />
              Create an account to track giving and saved resources.
            </label>
            <label className="flex items-start gap-3">
              <input
                name="subscribeDevotional"
                type="checkbox"
                className="mt-1 size-4"
                checked={donor.subscribeDevotional}
                onChange={(event) => setDonor((current) => ({ ...current, subscribeDevotional: event.target.checked }))}
              />
              Send me daily devotionals and ministry updates.
            </label>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => setStep(1)} className="h-12">
              Back
            </Button>
            <Button type="button" onClick={() => setStep(3)} className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
              Continue to payment
            </Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="grid gap-5">
          <div>
            <p className="eyebrow">Payment</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-rcm-navy">
              Complete my gift
            </h2>
            <p className="mt-3 text-rcm-fog">
              Choose a secure provider. Card details are handled by the payment
              provider; RCM never stores raw card information.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {providers.map((item) => {
              const Icon = item.icon;
              const disabled = !providerSupportsCurrency(item.value, currency);
              return (
                <button
                  key={item.value}
                  type="button"
                  disabled={disabled}
                  onClick={() => setProvider(item.value)}
                  className={cn(
                    "min-h-24 rounded-lg border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-45",
                    provider === item.value
                      ? "border-rcm-gold bg-rcm-ivory"
                      : "border-rcm-border bg-white hover:border-rcm-gold"
                  )}
                >
                  <Icon className="mb-3 size-6 text-rcm-gold" aria-hidden />
                  <span className="font-bold text-rcm-navy">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="rounded-lg border border-rcm-border bg-rcm-ivory p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-rcm-navy">
              <LockKeyhole className="size-4 text-rcm-gold" aria-hidden />
              Secure gift summary
            </div>
            <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
              <div>
                <dt className="text-rcm-fog">Amount</dt>
                <dd className="data-font text-xl font-bold text-rcm-navy">
                  {currency} {amount.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-rcm-fog">Frequency</dt>
                <dd className="font-semibold capitalize text-rcm-navy">{frequency}</dd>
              </div>
              <div>
                <dt className="text-rcm-fog">Cause</dt>
                <dd className="font-semibold text-rcm-navy">
                  {causes.find((item) => item.value === cause)?.label}
                </dd>
              </div>
              <div>
                <dt className="text-rcm-fog">Provider</dt>
                <dd className="font-semibold capitalize text-rcm-navy">{provider}</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => setStep(2)} className="h-12">
              Back
            </Button>
            <Button disabled={status === "loading"} className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
              <HeartHandshake className="size-5" aria-hidden />
              {status === "loading" ? "Preparing secure gift" : "Complete My Gift"}
            </Button>
          </div>
          {message ? (
            <p
              className={cn(
                "flex items-start gap-2 rounded-md p-4 text-sm",
                status === "error" ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"
              )}
            >
              <CheckCircle2 className="mt-0.5 size-4" aria-hidden />
              {message}
            </p>
          ) : null}
        </section>
      ) : null}
    </form>
  );
}

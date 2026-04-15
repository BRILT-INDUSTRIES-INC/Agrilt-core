"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatCurrency } from "@/lib/utils";
import type { Wallet, Escrow, Order } from "@/lib/database.types";

type PaymentMethod = "mtn" | "airtel" | "bank" | "crypto";

export default function WalletPage() {
  const { profile } = useAuth();
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [escrows, setEscrows] = useState<(Escrow & { order?: Order })[]>([]);
  const [showFundModal, setShowFundModal] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<"UGX" | "USDT">("UGX");
  const [fundAmount, setFundAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mtn");
  const [fundStep, setFundStep] = useState<"method" | "details" | "confirm">("method");

  useEffect(() => {
    if (!profile) return;
    const fetchData = async () => {
      const { data: w } = await supabase
        .from("wallets")
        .select("*")
        .eq("user_id", profile.id);
      if (w) setWallets(w);

      const { data: orders } = await supabase
        .from("orders")
        .select("*")
        .or(`buyer_id.eq.${profile.id},seller_id.eq.${profile.id}`);

      if (orders && orders.length > 0) {
        const orderIds = orders.map((o) => o.id);
        const { data: e } = await supabase
          .from("escrow")
          .select("*")
          .in("order_id", orderIds);
        if (e) {
          setEscrows(
            e.map((esc: Escrow) => ({
              ...esc,
              order: (orders as Order[]).find((o) => o.id === esc.order_id),
            }))
          );
        }
      }
    };
    fetchData();
  }, [profile]);

  const paymentMethods: { id: PaymentMethod; name: string; icon: string; color: string }[] = [
    { id: "mtn", name: "MTN Mobile Money", icon: "M", color: "#ffcc00" },
    { id: "airtel", name: "Airtel Money", icon: "A", color: "#ed1c24" },
    { id: "bank", name: "Bank Transfer", icon: "B", color: "#4f9cf7" },
    { id: "crypto", name: "Cryptocurrency (USDT)", icon: "C", color: "#26a17b" },
  ];

  const resetFundModal = () => {
    setShowFundModal(false);
    setFundStep("method");
    setFundAmount("");
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">Wallet</h1>
        <p className="text-white/40 text-sm">Manage your funds and escrow</p>
      </motion.div>

      {/* Wallet Balances */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {wallets.map((wallet) => (
          <Card key={wallet.id} variant="glass" className="relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#c9a84c]/5 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-[#2d6a4f]/10 rounded-full" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <Badge>{wallet.currency}</Badge>
                <span className="text-xs text-white/30">Multi-currency Wallet</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">
                {formatCurrency(wallet.balance, wallet.currency)}
              </p>
              <p className="text-white/30 text-xs mb-4">Available Balance</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    setSelectedCurrency(wallet.currency);
                    setShowFundModal(true);
                  }}
                >
                  Fund Wallet
                </Button>
                <Button variant="outline" size="sm">
                  Withdraw
                </Button>
              </div>
            </div>
          </Card>
        ))}
        {wallets.length === 0 && (
          <>
            <Card variant="glass">
              <Badge>UGX</Badge>
              <p className="text-3xl font-bold text-white mt-4 mb-1">UGX 0</p>
              <p className="text-white/30 text-xs mb-4">Available Balance</p>
              <Button size="sm" onClick={() => { setSelectedCurrency("UGX"); setShowFundModal(true); }}>
                Fund Wallet
              </Button>
            </Card>
            <Card variant="glass">
              <Badge>USDT</Badge>
              <p className="text-3xl font-bold text-white mt-4 mb-1">0.00 USDT</p>
              <p className="text-white/30 text-xs mb-4">Available Balance</p>
              <Button size="sm" onClick={() => { setSelectedCurrency("USDT"); setShowFundModal(true); }}>
                Fund Wallet
              </Button>
            </Card>
          </>
        )}
      </motion.div>

      {/* Escrow Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Tabs
          tabs={[
            { id: "escrow", label: "Escrow" },
            { id: "history", label: "Transaction History" },
          ]}
        >
          {(activeTab) =>
            activeTab === "escrow" ? (
              <Card>
                <div className="space-y-3">
                  {escrows.length === 0 ? (
                    <div className="text-center py-8">
                      <svg className="w-12 h-12 mx-auto text-white/10 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <p className="text-white/40 text-sm">No escrow transactions</p>
                      <p className="text-white/20 text-xs mt-1">Escrow holds funds securely during transactions</p>
                    </div>
                  ) : (
                    escrows.map((esc) => (
                      <div key={esc.id} className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl">
                        <div>
                          <p className="text-sm text-white">Order #{esc.order_id.slice(0, 8)}</p>
                          <p className="text-xs text-white/40">
                            {formatCurrency(esc.amount, esc.currency)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={
                              esc.status === "released"
                                ? "success"
                                : esc.status === "disputed"
                                ? "danger"
                                : esc.status === "held"
                                ? "warning"
                                : "default"
                            }
                          >
                            {esc.status}
                          </Badge>
                          {esc.status === "held" && esc.order?.buyer_id === profile?.id && (
                            <Button variant="ghost" size="sm" className="text-emerald-400">
                              Confirm Delivery
                            </Button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            ) : (
              <Card>
                <div className="text-center py-8">
                  <p className="text-white/40 text-sm">Transaction history coming soon</p>
                </div>
              </Card>
            )
          }
        </Tabs>
      </motion.div>

      {/* Fund Wallet Modal */}
      <Modal isOpen={showFundModal} onClose={resetFundModal} title={`Fund ${selectedCurrency} Wallet`}>
        {fundStep === "method" && (
          <div className="space-y-3">
            <p className="text-white/50 text-sm mb-4">Select a payment method</p>
            {paymentMethods
              .filter((m) => (selectedCurrency === "USDT" ? m.id === "crypto" : m.id !== "crypto"))
              .map((method) => (
                <button
                  key={method.id}
                  onClick={() => {
                    setPaymentMethod(method.id);
                    setFundStep("details");
                  }}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all duration-200 text-left"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: `${method.color}20`, color: method.color }}
                  >
                    {method.icon}
                  </div>
                  <span className="text-white text-sm">{method.name}</span>
                </button>
              ))}
          </div>
        )}

        {fundStep === "details" && (
          <div className="space-y-4">
            <Input
              id="amount"
              label="Amount"
              type="number"
              min="0"
              step={selectedCurrency === "USDT" ? "0.01" : "1000"}
              placeholder={selectedCurrency === "USDT" ? "0.00" : "0"}
              value={fundAmount}
              onChange={(e) => setFundAmount(e.target.value)}
            />

            {paymentMethod === "mtn" && (
              <div className="p-4 bg-[#ffcc00]/10 border border-[#ffcc00]/20 rounded-xl">
                <p className="text-sm text-[#ffcc00] font-medium mb-2">MTN Mobile Money</p>
                <Input id="phone-mtn" placeholder="e.g. 0771234567" label="Phone Number" />
                <p className="text-xs text-white/30 mt-2">
                  You will receive an MTN prompt to confirm payment
                </p>
              </div>
            )}

            {paymentMethod === "airtel" && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <p className="text-sm text-red-400 font-medium mb-2">Airtel Money</p>
                <Input id="phone-airtel" placeholder="e.g. 0701234567" label="Phone Number" />
                <p className="text-xs text-white/30 mt-2">
                  You will receive an Airtel prompt to confirm payment
                </p>
              </div>
            )}

            {paymentMethod === "bank" && (
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <p className="text-sm text-blue-400 font-medium mb-2">Bank Transfer</p>
                <div className="space-y-2 text-xs text-white/50">
                  <p>Bank: <span className="text-white/80">Stanbic Bank Uganda</span></p>
                  <p>Account: <span className="text-white/80">9030005678901</span></p>
                  <p>Name: <span className="text-white/80">Agrilt Systems Ltd</span></p>
                  <p>Reference: <span className="text-white/80">{profile?.id?.slice(0, 8)}</span></p>
                </div>
              </div>
            )}

            {paymentMethod === "crypto" && (
              <div className="p-4 bg-[#26a17b]/10 border border-[#26a17b]/20 rounded-xl">
                <p className="text-sm text-[#26a17b] font-medium mb-2">USDT (TRC-20)</p>
                <div className="bg-white/5 p-3 rounded-lg break-all text-xs text-white/70 font-mono">
                  TXqBz8VCfR3yKM9oWkdE5g7nK4...
                </div>
                <p className="text-xs text-white/30 mt-2">
                  Send USDT to the above address. Minimum: 10 USDT
                </p>
              </div>
            )}

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setFundStep("method")} className="flex-1">
                Back
              </Button>
              <Button
                onClick={() => setFundStep("confirm")}
                disabled={!fundAmount || parseFloat(fundAmount) <= 0}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {fundStep === "confirm" && (
          <div className="space-y-4">
            <div className="p-4 bg-white/[0.03] rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Amount</span>
                <span className="text-white font-medium">
                  {formatCurrency(parseFloat(fundAmount) || 0, selectedCurrency)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Method</span>
                <span className="text-white font-medium capitalize">
                  {paymentMethods.find((m) => m.id === paymentMethod)?.name}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Fee</span>
                <span className="text-white/60">0.00</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between text-sm">
                <span className="text-white/60">Total</span>
                <span className="text-[#c9a84c] font-bold">
                  {formatCurrency(parseFloat(fundAmount) || 0, selectedCurrency)}
                </span>
              </div>
            </div>
            <p className="text-xs text-white/30 text-center">
              This is a UI mockup. No actual payment will be processed.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setFundStep("details")} className="flex-1">
                Back
              </Button>
              <Button onClick={resetFundModal} className="flex-1">
                Confirm Payment
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

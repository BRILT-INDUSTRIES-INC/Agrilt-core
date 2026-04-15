"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatCurrency } from "@/lib/utils";
import type { Wallet, Order } from "@/lib/database.types";
import Link from "next/link";

export default function DashboardPage() {
  const { profile } = useAuth();
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!profile) return;
    const fetchData = async () => {
      const { data: w } = await supabase
        .from("wallets")
        .select("*")
        .eq("user_id", profile.id);
      if (w) setWallets(w);

      const { data: o } = await supabase
        .from("orders")
        .select("*")
        .or(`buyer_id.eq.${profile.id},seller_id.eq.${profile.id}`)
        .order("created_at", { ascending: false })
        .limit(5);
      if (o) setRecentOrders(o);
    };
    fetchData();
  }, [profile]);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="space-y-8">
      <motion.div {...fadeIn} transition={{ delay: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">
          Welcome back, {profile?.full_name || "User"}
        </h1>
        <p className="text-white/40 text-sm">
          Here&apos;s an overview of your Agrilt account
        </p>
      </motion.div>

      {/* Wallet Cards */}
      <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {wallets.map((wallet) => (
          <Card key={wallet.id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a84c]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <p className="text-white/40 text-sm mb-1">{wallet.currency} Balance</p>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(wallet.balance, wallet.currency)}
            </p>
            <Link href="/wallet">
              <Button variant="ghost" size="sm" className="mt-3 text-[#c9a84c]">
                Manage Wallet
              </Button>
            </Link>
          </Card>
        ))}
        {wallets.length === 0 && (
          <>
            <Card>
              <p className="text-white/40 text-sm mb-1">UGX Balance</p>
              <p className="text-2xl font-bold text-white">UGX 0</p>
            </Card>
            <Card>
              <p className="text-white/40 text-sm mb-1">USDT Balance</p>
              <p className="text-2xl font-bold text-white">0.00 USDT</p>
            </Card>
          </>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link href="/marketplace">
            <Card className="text-center hover:border-[#c9a84c]/30 cursor-pointer">
              <div className="w-10 h-10 mx-auto mb-2 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-sm text-white/70">Browse Market</p>
            </Card>
          </Link>
          <Link href="/wallet">
            <Card className="text-center hover:border-[#c9a84c]/30 cursor-pointer">
              <div className="w-10 h-10 mx-auto mb-2 bg-[#c9a84c]/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="text-sm text-white/70">Fund Wallet</p>
            </Card>
          </Link>
          {(profile?.role === "seller" || profile?.role === "service_provider") && (
            <Link href="/marketplace/listings/new">
              <Card className="text-center hover:border-[#c9a84c]/30 cursor-pointer">
                <div className="w-10 h-10 mx-auto mb-2 bg-blue-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-white/70">New Listing</p>
              </Card>
            </Link>
          )}
          <Link href="/kyc">
            <Card className="text-center hover:border-[#c9a84c]/30 cursor-pointer">
              <div className="w-10 h-10 mx-auto mb-2 bg-purple-500/10 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-sm text-white/70">KYC Status</p>
            </Card>
          </Link>
        </div>
      </motion.div>

      {/* Recent Orders */}
      <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
        <h2 className="text-lg font-semibold text-white mb-4">Recent Orders</h2>
        <Card>
          {recentOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-white/40 text-sm">No orders yet</p>
              <Link href="/marketplace">
                <Button variant="outline" size="sm" className="mt-3">
                  Browse Marketplace
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl"
                >
                  <div>
                    <p className="text-sm text-white">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-white/40">
                      {formatCurrency(order.total_amount, order.currency)}
                    </p>
                  </div>
                  <Badge
                    variant={
                      order.status === "delivered"
                        ? "success"
                        : order.status === "cancelled"
                        ? "danger"
                        : order.status === "shipped"
                        ? "info"
                        : "warning"
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
}

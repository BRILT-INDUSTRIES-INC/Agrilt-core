"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Profile, KycSubmission, Escrow, Order } from "@/lib/database.types";

export default function BriltHQPage() {
  const { profile } = useAuth();
  const [users, setUsers] = useState<Profile[]>([]);
  const [kycSubmissions, setKycSubmissions] = useState<(KycSubmission & { profile?: Profile })[]>([]);
  const [escrows, setEscrows] = useState<(Escrow & { order?: Order })[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({ users: 0, orders: 0, escrowHeld: 0, kycPending: 0 });
  const [selectedKyc, setSelectedKyc] = useState<(KycSubmission & { profile?: Profile }) | null>(null);
  const [selectedEscrow, setSelectedEscrow] = useState<(Escrow & { order?: Order }) | null>(null);

  useEffect(() => {
    if (profile?.role !== "admin") return;
    const fetchData = async () => {
      // Fetch users
      const { data: profilesData } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });
      if (profilesData) setUsers(profilesData);

      // Fetch KYC submissions
      const { data: kycData } = await supabase
        .from("kyc_submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (kycData && profilesData) {
        setKycSubmissions(
          kycData.map((kyc: KycSubmission) => ({
            ...kyc,
            profile: profilesData.find((p: Profile) => p.id === kyc.user_id),
          }))
        );
      }

      // Fetch orders
      const { data: ordersData } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      if (ordersData) setOrders(ordersData);

      // Fetch escrows
      const { data: escrowData } = await supabase
        .from("escrow")
        .select("*")
        .order("created_at", { ascending: false });
      if (escrowData && ordersData) {
        setEscrows(
          escrowData.map((esc: Escrow) => ({
            ...esc,
            order: ordersData.find((o: Order) => o.id === esc.order_id),
          }))
        );
      }

      // Calculate stats
      const kycList = kycData as KycSubmission[] | null;
      const escrowList = (escrowData as Escrow[] | null) || [];
      setStats({
        users: profilesData?.length || 0,
        orders: ordersData?.length || 0,
        escrowHeld: escrowList.filter((e) => e.status === "held").reduce((sum, e) => sum + e.amount, 0),
        kycPending: kycList?.filter((k) => k.status === "pending").length || 0,
      });
    };
    fetchData();
  }, [profile]);

  const handleKycAction = async (kycId: string, action: "approved" | "rejected") => {
    if (!profile) return;
    await supabase
      .from("kyc_submissions")
      .update({ status: action, reviewed_by: profile.id, reviewed_at: new Date().toISOString() })
      .eq("id", kycId);

    setKycSubmissions((prev) =>
      prev.map((k) =>
        k.id === kycId ? { ...k, status: action, reviewed_by: profile.id, reviewed_at: new Date().toISOString() } : k
      )
    );
    setSelectedKyc(null);
  };

  const handleEscrowRelease = async (escrowId: string) => {
    await supabase
      .from("escrow")
      .update({ status: "released", released_at: new Date().toISOString() })
      .eq("id", escrowId);

    setEscrows((prev) =>
      prev.map((e) =>
        e.id === escrowId ? { ...e, status: "released", released_at: new Date().toISOString() } : e
      )
    );
    setSelectedEscrow(null);
  };

  if (profile?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="text-center max-w-md">
          <svg className="w-16 h-16 mx-auto text-red-400/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h2 className="text-xl font-bold text-white mb-2">Access Restricted</h2>
          <p className="text-white/40 text-sm">
            Brilt HQ is only accessible to platform administrators.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold text-white">Brilt HQ</h1>
          <Badge variant="warning">Admin</Badge>
        </div>
        <p className="text-white/40 text-sm">Platform administration and monitoring</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <Card>
          <p className="text-white/40 text-xs mb-1">Total Users</p>
          <p className="text-2xl font-bold text-white">{stats.users}</p>
        </Card>
        <Card>
          <p className="text-white/40 text-xs mb-1">Total Orders</p>
          <p className="text-2xl font-bold text-white">{stats.orders}</p>
        </Card>
        <Card>
          <p className="text-white/40 text-xs mb-1">Escrow Held</p>
          <p className="text-2xl font-bold text-[#c9a84c]">
            {escrows.filter((e) => e.status === "held").length}
          </p>
        </Card>
        <Card>
          <p className="text-white/40 text-xs mb-1">KYC Pending</p>
          <p className="text-2xl font-bold text-amber-400">{stats.kycPending}</p>
        </Card>
      </motion.div>

      {/* Main Tabs */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Tabs
          tabs={[
            { id: "users", label: "Users" },
            { id: "kyc", label: "KYC Verification" },
            { id: "escrow", label: "Escrow" },
            { id: "activity", label: "Activity" },
          ]}
        >
          {(activeTab) => {
            if (activeTab === "users") {
              return (
                <Card>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-white/30 border-b border-white/5">
                          <th className="pb-3 font-medium">User</th>
                          <th className="pb-3 font-medium">Email</th>
                          <th className="pb-3 font-medium">Role</th>
                          <th className="pb-3 font-medium">Joined</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {users.map((user) => (
                          <tr key={user.id}>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] text-xs font-bold">
                                  {user.full_name?.[0] || user.email[0].toUpperCase()}
                                </div>
                                <span className="text-white">{user.full_name || "—"}</span>
                              </div>
                            </td>
                            <td className="py-3 text-white/50">{user.email}</td>
                            <td className="py-3">
                              <Badge
                                variant={user.role === "admin" ? "warning" : "default"}
                              >
                                {user.role.replace("_", " ")}
                              </Badge>
                            </td>
                            <td className="py-3 text-white/40">{formatDate(user.created_at)}</td>
                          </tr>
                        ))}
                        {users.length === 0 && (
                          <tr>
                            <td colSpan={4} className="py-8 text-center text-white/30">
                              No users found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </Card>
              );
            }

            if (activeTab === "kyc") {
              return (
                <Card>
                  <div className="space-y-3">
                    {kycSubmissions.length === 0 ? (
                      <div className="text-center py-8 text-white/30">No KYC submissions</div>
                    ) : (
                      kycSubmissions.map((kyc) => (
                        <div
                          key={kyc.id}
                          className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/50 text-xs font-bold">
                              {kyc.profile?.full_name?.[0] || "U"}
                            </div>
                            <div>
                              <p className="text-sm text-white">{kyc.profile?.full_name || kyc.profile?.email}</p>
                              <p className="text-xs text-white/30">{formatDate(kyc.created_at)}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge
                              variant={
                                kyc.status === "approved" ? "success" : kyc.status === "rejected" ? "danger" : "warning"
                              }
                            >
                              {kyc.status}
                            </Badge>
                            {kyc.status === "pending" && (
                              <Button size="sm" variant="outline" onClick={() => setSelectedKyc(kyc)}>
                                Review
                              </Button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              );
            }

            if (activeTab === "escrow") {
              return (
                <Card>
                  <div className="space-y-3">
                    {escrows.length === 0 ? (
                      <div className="text-center py-8 text-white/30">No escrow transactions</div>
                    ) : (
                      escrows.map((esc) => (
                        <div
                          key={esc.id}
                          className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl"
                        >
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
                            {esc.status === "held" && (
                              <Button size="sm" variant="outline" onClick={() => setSelectedEscrow(esc)}>
                                Manage
                              </Button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              );
            }

            // Activity tab
            return (
              <Card>
                <div className="space-y-3">
                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-white/30">No activity yet</div>
                  ) : (
                    orders.slice(0, 20).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl"
                      >
                        <div>
                          <p className="text-sm text-white">
                            Order #{order.id.slice(0, 8)}
                          </p>
                          <p className="text-xs text-white/40">
                            {formatCurrency(order.total_amount, order.currency)} &middot; {formatDate(order.created_at)}
                          </p>
                        </div>
                        <Badge
                          variant={
                            order.status === "delivered"
                              ? "success"
                              : order.status === "cancelled"
                              ? "danger"
                              : "warning"
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            );
          }}
        </Tabs>
      </motion.div>

      {/* KYC Review Modal */}
      <Modal
        isOpen={!!selectedKyc}
        onClose={() => setSelectedKyc(null)}
        title="Review KYC Submission"
      >
        {selectedKyc && (
          <div className="space-y-4">
            <div className="p-3 bg-white/[0.03] rounded-xl">
              <p className="text-sm text-white">{selectedKyc.profile?.full_name}</p>
              <p className="text-xs text-white/40">{selectedKyc.profile?.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-white/40 mb-2">ID Document</p>
                <div className="aspect-[4/3] bg-white/5 rounded-xl flex items-center justify-center">
                  <a
                    href={selectedKyc.id_document_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9a84c] text-xs hover:underline"
                  >
                    View Document
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs text-white/40 mb-2">Selfie Verification</p>
                <div className="aspect-[4/3] bg-white/5 rounded-xl flex items-center justify-center">
                  <a
                    href={selectedKyc.selfie_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9a84c] text-xs hover:underline"
                  >
                    View Selfie
                  </a>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="danger"
                className="flex-1"
                onClick={() => handleKycAction(selectedKyc.id, "rejected")}
              >
                Reject
              </Button>
              <Button
                className="flex-1"
                onClick={() => handleKycAction(selectedKyc.id, "approved")}
              >
                Approve
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Escrow Management Modal */}
      <Modal
        isOpen={!!selectedEscrow}
        onClose={() => setSelectedEscrow(null)}
        title="Manage Escrow"
      >
        {selectedEscrow && (
          <div className="space-y-4">
            <div className="p-4 bg-white/[0.03] rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Order</span>
                <span className="text-white">#{selectedEscrow.order_id.slice(0, 8)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Amount</span>
                <span className="text-white font-medium">
                  {formatCurrency(selectedEscrow.amount, selectedEscrow.currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Status</span>
                <Badge variant="warning">{selectedEscrow.status}</Badge>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="danger"
                className="flex-1"
                onClick={async () => {
                  await supabase
                    .from("escrow")
                    .update({ status: "disputed" })
                    .eq("id", selectedEscrow.id);
                  setEscrows((prev) =>
                    prev.map((e) => (e.id === selectedEscrow.id ? { ...e, status: "disputed" } : e))
                  );
                  setSelectedEscrow(null);
                }}
              >
                Mark Disputed
              </Button>
              <Button
                className="flex-1"
                onClick={() => handleEscrowRelease(selectedEscrow.id)}
              >
                Release Funds
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

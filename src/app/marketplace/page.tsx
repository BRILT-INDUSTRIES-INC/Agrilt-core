"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatCurrency } from "@/lib/utils";
import type { Listing } from "@/lib/database.types";
import Image from "next/image";
import Link from "next/link";

export default function MarketplacePage() {
  const { profile } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [ordering, setOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const fetchListings = async () => {
      let query = supabase
        .from("listings")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (category !== "all") {
        query = query.eq("category", category);
      }

      const { data } = await query;
      if (data) setListings(data);
    };
    fetchListings();
  }, [category]);

  const filteredListings = listings.filter(
    (l) =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase())
  );

  const handlePlaceOrder = async () => {
    if (!selectedListing || !profile) return;
    setOrdering(true);

    const totalAmount = selectedListing.price * orderQuantity;

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        buyer_id: profile.id,
        seller_id: selectedListing.seller_id,
        listing_id: selectedListing.id,
        quantity: orderQuantity,
        total_amount: totalAmount,
        currency: selectedListing.currency,
        status: "pending",
      })
      .select()
      .single();

    if (!orderError && order) {
      await supabase.from("escrow").insert({
        order_id: order.id,
        amount: totalAmount,
        currency: selectedListing.currency,
        status: "held",
      });

      setOrderSuccess(true);
      setTimeout(() => {
        setSelectedListing(null);
        setOrderSuccess(false);
        setOrderQuantity(1);
      }, 2000);
    }

    setOrdering(false);
  };

  const categories = ["all", "grains", "vegetables", "fruits", "livestock", "dairy", "services"];
  const isSeller = profile?.role === "seller" || profile?.role === "service_provider";

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Marketplace</h1>
          <p className="text-white/40 text-sm">Browse agricultural products and services</p>
        </div>
        {isSeller && (
          <Link href="/marketplace/listings/new">
            <Button>
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              New Listing
            </Button>
          </Link>
        )}
      </motion.div>

      {/* Search and Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <Input
              placeholder="Search products and services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200 ${
                category === cat
                  ? "bg-[#c9a84c] text-[#0a0a0a]"
                  : "bg-white/5 text-white/50 hover:text-white/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Listings Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredListings.map((listing) => (
          <Card
            key={listing.id}
            className="hover:border-[#c9a84c]/30 cursor-pointer transition-all duration-300"
            onClick={() => setSelectedListing(listing)}
          >
            <div className="w-full h-40 bg-white/[0.02] rounded-xl mb-4 flex items-center justify-center">
              {listing.image_url ? (
                <Image
                  src={listing.image_url}
                  alt={listing.title}
                  width={400}
                  height={160}
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <svg className="w-12 h-12 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-white font-medium text-sm">{listing.title}</h3>
              <Badge variant="info">{listing.category}</Badge>
            </div>
            <p className="text-white/40 text-xs line-clamp-2 mb-3">{listing.description}</p>
            <div className="flex items-center justify-between">
              <p className="text-[#c9a84c] font-semibold">
                {formatCurrency(listing.price, listing.currency)}
                <span className="text-white/30 font-normal text-xs"> / {listing.unit}</span>
              </p>
              <p className="text-xs text-white/30">{listing.quantity} available</p>
            </div>
          </Card>
        ))}
      </motion.div>

      {filteredListings.length === 0 && (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-white/10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p className="text-white/40">No listings found</p>
          <p className="text-white/20 text-sm mt-1">Check back later or adjust your filters</p>
        </div>
      )}

      {/* Order Modal */}
      <Modal
        isOpen={!!selectedListing}
        onClose={() => { setSelectedListing(null); setOrderSuccess(false); }}
        title={selectedListing?.title || ""}
      >
        {orderSuccess ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-white font-semibold">Order Placed!</p>
            <p className="text-white/40 text-sm mt-1">Funds held in escrow until delivery confirmed</p>
          </div>
        ) : selectedListing && (
          <div className="space-y-4">
            <p className="text-white/60 text-sm">{selectedListing.description}</p>
            <div className="flex items-center justify-between p-3 bg-white/[0.03] rounded-xl">
              <span className="text-white/40 text-sm">Price per {selectedListing.unit}</span>
              <span className="text-[#c9a84c] font-semibold">
                {formatCurrency(selectedListing.price, selectedListing.currency)}
              </span>
            </div>
            <Input
              id="quantity"
              label="Quantity"
              type="number"
              min={1}
              max={selectedListing.quantity}
              value={orderQuantity}
              onChange={(e) => setOrderQuantity(parseInt(e.target.value) || 1)}
            />
            <div className="flex items-center justify-between p-3 bg-[#c9a84c]/10 border border-[#c9a84c]/20 rounded-xl">
              <span className="text-white/60 text-sm">Total</span>
              <span className="text-[#c9a84c] font-bold text-lg">
                {formatCurrency(selectedListing.price * orderQuantity, selectedListing.currency)}
              </span>
            </div>
            <p className="text-xs text-white/30">
              Funds will be held in escrow until you confirm delivery.
            </p>
            <Button
              onClick={handlePlaceOrder}
              disabled={ordering || profile?.role !== "buyer"}
              className="w-full"
            >
              {ordering ? "Placing Order..." : "Place Order"}
            </Button>
            {profile?.role !== "buyer" && (
              <p className="text-xs text-amber-400 text-center">
                Only buyers can place orders
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

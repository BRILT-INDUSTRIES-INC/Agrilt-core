"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { motion } from "framer-motion";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function NewListingPage() {
  const { profile } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    currency: "UGX",
    category: "grains",
    quantity: "",
    unit: "kg",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setLoading(true);
    setError(null);

    const { error: insertError } = await supabase.from("listings").insert({
      seller_id: profile.id,
      title: form.title,
      description: form.description,
      price: parseFloat(form.price),
      currency: form.currency as "UGX" | "USDT",
      category: form.category,
      quantity: parseInt(form.quantity),
      unit: form.unit,
      is_active: true,
      image_url: null,
    });

    if (insertError) {
      setError(insertError.message);
    } else {
      router.push("/marketplace");
    }
    setLoading(false);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/40 hover:text-white/80 text-sm mb-6 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Marketplace
        </button>

        <h1 className="text-2xl font-bold text-white mb-1">Create New Listing</h1>
        <p className="text-white/40 text-sm mb-6">List your agricultural product or service</p>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="title"
              label="Title"
              placeholder="e.g. Fresh Organic Coffee Beans"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-white/60">Description</label>
              <textarea
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#c9a84c]/50 focus:ring-1 focus:ring-[#c9a84c]/50 transition-all duration-300 min-h-[100px] resize-none"
                placeholder="Describe your product or service..."
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                id="price"
                label="Price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
                required
              />
              <Select
                id="currency"
                label="Currency"
                value={form.currency}
                onChange={(e) => updateField("currency", e.target.value)}
                options={[
                  { value: "UGX", label: "UGX (Ugandan Shilling)" },
                  { value: "USDT", label: "USDT (Tether)" },
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                id="quantity"
                label="Quantity Available"
                type="number"
                min="1"
                placeholder="0"
                value={form.quantity}
                onChange={(e) => updateField("quantity", e.target.value)}
                required
              />
              <Select
                id="unit"
                label="Unit"
                value={form.unit}
                onChange={(e) => updateField("unit", e.target.value)}
                options={[
                  { value: "kg", label: "Kilograms (kg)" },
                  { value: "ton", label: "Tonnes" },
                  { value: "bag", label: "Bags" },
                  { value: "crate", label: "Crates" },
                  { value: "unit", label: "Units" },
                  { value: "hour", label: "Hours (service)" },
                ]}
              />
            </div>

            <Select
              id="category"
              label="Category"
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              options={[
                { value: "grains", label: "Grains & Cereals" },
                { value: "vegetables", label: "Vegetables" },
                { value: "fruits", label: "Fruits" },
                { value: "livestock", label: "Livestock" },
                { value: "dairy", label: "Dairy Products" },
                { value: "services", label: "Agricultural Services" },
              ]}
            />

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                {error}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating..." : "Create Listing"}
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}

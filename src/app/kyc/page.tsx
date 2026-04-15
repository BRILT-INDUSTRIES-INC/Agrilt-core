"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { KycSubmission } from "@/lib/database.types";

export default function KycPage() {
  const { profile } = useAuth();
  const [submission, setSubmission] = useState<KycSubmission | null>(null);
  const [uploading, setUploading] = useState(false);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const idInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!profile) return;
    const fetchKyc = async () => {
      const { data } = await supabase
        .from("kyc_submissions")
        .select("*")
        .eq("user_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      if (data) setSubmission(data);
    };
    fetchKyc();
  }, [profile]);

  const handleSubmit = async () => {
    if (!profile || !idFile || !selfieFile) return;
    setUploading(true);
    setError(null);

    const idPath = `${profile.id}/id-${Date.now()}-${idFile.name}`;
    const selfiePath = `${profile.id}/selfie-${Date.now()}-${selfieFile.name}`;

    const { error: idError } = await supabase.storage
      .from("kyc-documents")
      .upload(idPath, idFile);

    if (idError) {
      setError("Failed to upload ID document: " + idError.message);
      setUploading(false);
      return;
    }

    const { error: selfieError } = await supabase.storage
      .from("kyc-documents")
      .upload(selfiePath, selfieFile);

    if (selfieError) {
      setError("Failed to upload selfie: " + selfieError.message);
      setUploading(false);
      return;
    }

    const { data: idUrl } = supabase.storage
      .from("kyc-documents")
      .getPublicUrl(idPath);
    const { data: selfieUrl } = supabase.storage
      .from("kyc-documents")
      .getPublicUrl(selfiePath);

    const { data: newSubmission, error: insertError } = await supabase
      .from("kyc_submissions")
      .insert({
        user_id: profile.id,
        id_document_url: idUrl.publicUrl,
        selfie_url: selfieUrl.publicUrl,
        status: "pending",
        reviewed_by: null,
        reviewed_at: null,
      })
      .select()
      .single();

    if (insertError) {
      setError("Failed to submit KYC: " + insertError.message);
    } else if (newSubmission) {
      setSubmission(newSubmission);
    }

    setUploading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white mb-1">KYC Verification</h1>
        <p className="text-white/40 text-sm">
          Verify your identity to unlock full marketplace features
        </p>
      </motion.div>

      {/* Status Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card variant="glass">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                submission?.status === "approved"
                  ? "bg-emerald-500/20"
                  : submission?.status === "rejected"
                  ? "bg-red-500/20"
                  : submission?.status === "pending"
                  ? "bg-amber-500/20"
                  : "bg-white/5"
              }`}>
                {submission?.status === "approved" ? (
                  <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : submission?.status === "rejected" ? (
                  <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : submission?.status === "pending" ? (
                  <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-white font-medium">Verification Status</p>
                <p className="text-white/40 text-sm">
                  {submission?.status === "approved"
                    ? "Your identity has been verified"
                    : submission?.status === "rejected"
                    ? "Your submission was rejected. Please resubmit."
                    : submission?.status === "pending"
                    ? "Your documents are being reviewed"
                    : "Submit your documents to get verified"}
                </p>
              </div>
            </div>
            <Badge
              variant={
                submission?.status === "approved"
                  ? "success"
                  : submission?.status === "rejected"
                  ? "danger"
                  : submission?.status === "pending"
                  ? "warning"
                  : "default"
              }
            >
              {submission?.status || "Not Submitted"}
            </Badge>
          </div>
        </Card>
      </motion.div>

      {/* Upload Form */}
      {(!submission || submission.status === "rejected") && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Submit Documents</h2>
            <div className="space-y-4">
              {/* ID Document */}
              <div
                onClick={() => idInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center cursor-pointer hover:border-[#c9a84c]/30 transition-all duration-300"
              >
                <input
                  ref={idInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setIdFile(e.target.files?.[0] || null)}
                />
                <svg className="w-8 h-8 mx-auto text-white/20 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0" />
                </svg>
                <p className="text-sm text-white/60">
                  {idFile ? idFile.name : "Upload ID Document"}
                </p>
                <p className="text-xs text-white/30 mt-1">
                  National ID, Passport, or Driver&apos;s License
                </p>
              </div>

              {/* Selfie */}
              <div
                onClick={() => selfieInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center cursor-pointer hover:border-[#c9a84c]/30 transition-all duration-300"
              >
                <input
                  ref={selfieInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setSelfieFile(e.target.files?.[0] || null)}
                />
                <svg className="w-8 h-8 mx-auto text-white/20 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-sm text-white/60">
                  {selfieFile ? selfieFile.name : "Upload Selfie Verification"}
                </p>
                <p className="text-xs text-white/30 mt-1">
                  Clear photo of your face holding your ID
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                  {error}
                </div>
              )}

              <Button
                onClick={handleSubmit}
                disabled={!idFile || !selfieFile || uploading}
                className="w-full"
              >
                {uploading ? "Uploading..." : "Submit for Verification"}
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Info */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card variant="glass">
          <h3 className="text-white font-medium mb-3">Why Verify?</h3>
          <ul className="space-y-2 text-sm text-white/40">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
              List products and services on the marketplace
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
              Access higher transaction limits
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
              Withdraw funds to your bank or mobile money
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
              Build trust with buyers and sellers
            </li>
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}

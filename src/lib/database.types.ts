export type UserRole = "buyer" | "seller" | "service_provider" | "admin";
export type EscrowStatus = "pending" | "held" | "released" | "disputed";
export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
export type KycStatus = "pending" | "approved" | "rejected";
export type Currency = "UGX" | "USDT";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  currency: Currency;
  balance: number;
  created_at: string;
  updated_at: string;
}

export interface Listing {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  price: number;
  currency: Currency;
  category: string;
  image_url: string | null;
  quantity: number;
  unit: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  seller_id: string;
  listing_id: string;
  quantity: number;
  total_amount: number;
  currency: Currency;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export interface Escrow {
  id: string;
  order_id: string;
  amount: number;
  currency: Currency;
  status: EscrowStatus;
  released_at: string | null;
  created_at: string;
}

export interface KycSubmission {
  id: string;
  user_id: string;
  id_document_url: string;
  selfie_url: string;
  status: KycStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at">>;
      };
      wallets: {
        Row: Wallet;
        Insert: Omit<Wallet, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Wallet, "id" | "created_at">>;
      };
      listings: {
        Row: Listing;
        Insert: Omit<Listing, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Listing, "id" | "created_at">>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Order, "id" | "created_at">>;
      };
      escrow: {
        Row: Escrow;
        Insert: Omit<Escrow, "id" | "created_at">;
        Update: Partial<Omit<Escrow, "id" | "created_at">>;
      };
      kyc_submissions: {
        Row: KycSubmission;
        Insert: Omit<KycSubmission, "id" | "created_at">;
        Update: Partial<Omit<KycSubmission, "id" | "created_at">>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      escrow_status: EscrowStatus;
      order_status: OrderStatus;
      kyc_status: KycStatus;
      currency: Currency;
    };
  };
}

export interface Transaction {
  id: string;
  stripe_event_id: string;
  payment_intent_id: string;
  charge_id: string | null;
  amount: number; // in cents
  currency: string;
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  billing_country: string | null;
  card_country: string | null;
  ip_country: string | null;
  card_brand: string | null;
  card_funding: string | null;
  card_last4: string | null;
  stripe_risk_score: number | null;
  stripe_risk_level: string | null;
  stripe_rule: string | null;
  status: string;
  created_at: string | null;
  radar_warning: boolean | null;
  // AI analysis (joined data)
  ai_risk_factor?: string | null;
  ai_explanation?: string | null;
  ai_score?: number | null;
}

export type RiskLevel = "highest" | "elevated" | "normal" | "not_assessed" | null;

export interface DashboardStats {
  total: number;
  pendingReview: number;
  approved: number;
  blocked: number;
  flagged: number;
  radarWarnings: number;
  totalVolume: number;
  currency: string;
}

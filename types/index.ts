export type UserRole = "client" | "admin";

export type ProjectStatus =
  | "pending"
  | "approved"
  | "in_progress"
  | "waiting_review"
  | "revision"
  | "completed"
  | "cancelled";

export type ProjectType = "website" | "web_admin" | "digital_assets" | "other";

export type ProjectUpdateType = "note" | "status" | "file" | "invoice" | "revision";

export type InvoiceStatus = "draft" | "sent" | "paid" | "cancelled";

export type NotificationType = "project_update" | "status" | "invoice" | "file" | "message" | "system";

export interface Profile {
  id: string;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  role: UserRole;
  business_name?: string | null;
  business_type?: string | null;
  business_address?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface SiteSetting {
  key: string;
  value?: string | null;
  updated_at?: string | null;
}

export interface Project {
  id: string;
  client_id?: string;
  title: string;
  description: string;
  type: ProjectType;
  status: ProjectStatus;
  budget?: number | null;
  deadline?: string | null;
  created_at: string;
  profiles?: Profile | null;
}

export interface ProjectUpdate {
  id: string;
  project_id: string;
  client_id: string;
  title: string;
  body?: string | null;
  type: ProjectUpdateType;
  old_status?: ProjectStatus | null;
  new_status?: ProjectStatus | null;
  created_by?: string | null;
  created_at: string;
}

export interface ProjectFile {
  id: string;
  project_id: string;
  client_id: string;
  file_name: string;
  file_type?: string | null;
  file_size?: number | null;
  storage_provider: "cloudflare_r2" | string;
  storage_key: string;
  uploaded_by?: string | null;
  created_at: string;
}


export interface Message {
  id: string;
  project_id?: string | null;
  sender_id: string;
  receiver_id?: string | null;
  body: string;
  created_at: string;
}

export interface Invoice {
  id: string;
  project_id?: string | null;
  client_id: string;
  invoice_number: string;
  title?: string | null;
  subtotal?: number | null;
  discount?: number | null;
  tax?: number | null;
  amount: number;
  status: InvoiceStatus;
  due_date?: string | null;
  notes?: string | null;
  payment_method?: string | null;
  payment_reference?: string | null;
  paid_at?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface ServiceItem {
  id?: string;
  title: string;
  description: string;
  icon: string;
  category?: string | null;
  price_label?: string | null;
  sort_order?: number | null;
  is_active?: boolean | null;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string | null;
  category?: string | null;
  client_name?: string | null;
  image_url?: string | null;
  project_url?: string | null;
  tags?: string | null;
  sort_order?: number | null;
  is_published: boolean;
  created_at: string;
  updated_at?: string | null;
}


export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price_label: string;
  features?: string | null;
  badge?: string | null;
  cta_label?: string | null;
  sort_order?: number | null;
  is_highlighted?: boolean | null;
  is_active?: boolean | null;
  created_at: string;
  updated_at?: string | null;
}


export interface NotificationItem {
  id: string;
  user_id: string;
  actor_id?: string | null;
  project_id?: string | null;
  title: string;
  body?: string | null;
  type: NotificationType;
  action_url?: string | null;
  is_read: boolean;
  read_at?: string | null;
  delivery_status?: Record<string, unknown> | null;
  created_at: string;
  projects?: Pick<Project, "id" | "title" | "status"> | null;
}

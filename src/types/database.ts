export type AppointmentStatus = 'new' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface Category {
  id: string;
  slug: string;
  name: string;
  sort_order: number | null;
  created_at: string;
}

export interface Service {
  id: string;
  category_id: string | null;
  slug: string;
  title: string;
  short_description: string;
  full_description: string | null;
  base_price: number;
  price_suffix: string | null;
  is_featured: boolean | null;
  created_at: string;
}

export interface ServiceWithCategory extends Service {
  categories: { id: string; slug: string; name: string } | null;
}

export interface AppointmentInsert {
  service_id?: string | null;
  client_name: string;
  client_phone: string;
  car_model?: string | null;
  preferred_date: string;
  preferred_time: string;
  comment?: string | null;
}

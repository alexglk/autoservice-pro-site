import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Category, ServiceWithCategory } from '@/types/database';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data as Category[];
    },
  });
}

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*, categories(id, slug, name)')
        .order('created_at', { ascending: true });
      if (error) throw error;
      return (data ?? []) as ServiceWithCategory[];
    },
  });
}

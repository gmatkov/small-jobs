import type { Ref } from 'vue';
import type { Database } from '~/types/database.types';

type AdRow = Database['public']['Tables']['ads']['Row'];

export type AdDetails = Pick<
  AdRow,
  | 'id'
  | 'title'
  | 'description'
  | 'postal_code'
  | 'location'
  | 'price'
  | 'status'
  | 'contact_method'
> & {
  categories: { name: string } | null;
};

interface CreateAdData {
  title: string;
  description: string;
  category: string;
  postalCode: string;
  city: string;
  contactMethod: string;
}

export const adService = {
  async createAd(data: CreateAdData) {
    return await $fetch<{ ad: Pick<AdRow, 'id'> }>('/api/ads', {
      method: 'POST',
      body: {
        title: data.title,
        description: data.description,
        category_id: data.category,
        postal_code: data.postalCode,
        location: data.city,
        price: null,
        contact_method: data.contactMethod,
      },
    });
  },

  getAd(id: Ref<string>) {
    return useFetch<{ ad: AdDetails }>(
      () => `/api/ads/${encodeURIComponent(id.value)}`,
    );
  },
};

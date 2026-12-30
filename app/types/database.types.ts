export type Database = {
  public: {
    Tables: {
      ads: {
        Row: {
          id: string;
          user_id: string;
          category_id: string;
          title: string;
          description: string;
          postal_code: string;
          location: string;
          price: number | null;
          status: 'draft' | 'published' | 'closed';
          contact_method: 'message' | 'phone' | 'both';
          created_at: string;
          updated_at: string;
        };

        Insert: {
          id?: string;
          user_id: string;
          category_id: string;
          title: string;
          description: string;
          postal_code: string;
          location: string;
          price?: number | null;
          status?: 'draft' | 'published' | 'closed';
          contact_method?: 'message' | 'phone' | 'both';
          created_at?: string;
          updated_at?: string;
        };

        Update: {
          id?: string;
          user_id?: string;
          category_id?: string;
          title?: string;
          description?: string;
          postal_code?: string;
          location?: string;
          price?: number | null;
          status?: 'draft' | 'published' | 'closed';
          contact_method?: 'message' | 'phone' | 'both';
          created_at?: string;
          updated_at?: string;
        };

        Relationships: [
          {
            foreignKeyName: 'ads_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'ads_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'users';
            referencedColumns: ['id'];
          },
        ];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};

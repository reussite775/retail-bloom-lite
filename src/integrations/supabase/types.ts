export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      assistant_messages: {
        Row: {
          created_at: string
          id: string
          message: NonNullable<Json>
          message_id: string
          organization_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: NonNullable<Json>
          message_id: string
          organization_id?: string
          role: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: NonNullable<Json>
          message_id?: string
          organization_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      couriers: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id?: string
          phone?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          phone?: string
        }
        Relationships: [
          {
            foreignKeyName: "couriers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      creator_storefronts: {
        Row: {
          organization_id: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          organization_id: string
          slug: string
          updated_at?: string
        }
        Update: {
          organization_id?: string
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "creator_storefronts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_payments: {
        Row: {
          amount: number
          created_at: string
          customer_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          customer_id: string
          id?: string
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          customer_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_payments_org_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          created_at: string
          id: string
          name: string
          phone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          phone?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          phone?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_org_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_zones: {
        Row: {
          created_at: string
          fee: number
          id: string
          name: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fee?: number
          id?: string
          name: string
          organization_id?: string
        }
        Update: {
          created_at?: string
          fee?: number
          id?: string
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_zones_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_categories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_collection_items: {
        Row: {
          collection_id: string
          created_at: string
          organization_id: string
          position: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          organization_id: string
          position?: number
          product_id: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          organization_id?: string
          position?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_collection_items_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "digital_collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_collection_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_collection_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_collections: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_collections_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_learner_courses: {
        Row: {
          first_viewed_at: string | null
          last_lesson_id: string | null
          last_viewed_at: string | null
          organization_id: string
          product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          first_viewed_at?: string | null
          last_lesson_id?: string | null
          last_viewed_at?: string | null
          organization_id: string
          product_id: string
          user_id: string
        }
        Update: {
          first_viewed_at?: string | null
          last_lesson_id?: string | null
          last_viewed_at?: string | null
          organization_id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_learner_courses_last_lesson_id_fkey"
            columns: ["last_lesson_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learner_courses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learner_courses_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learner_resume_same_course"
            columns: ["last_lesson_id", "product_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id", "product_id", "organization_id"]
          },
        ]
      }
      digital_learner_lessons: {
        Row: {
          completed_at: string | null
          first_viewed_at: string | null
          is_completed: boolean
          last_viewed_at: string | null
          lesson_id: string
          organization_id: string
          product_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          first_viewed_at?: string | null
          is_completed?: boolean
          last_viewed_at?: string | null
          lesson_id: string
          organization_id: string
          product_id: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          first_viewed_at?: string | null
          is_completed?: boolean
          last_viewed_at?: string | null
          lesson_id?: string
          organization_id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_learner_lessons_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learner_lessons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learner_lessons_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learner_lesson_same_course"
            columns: ["lesson_id", "product_id", "organization_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id", "product_id", "organization_id"]
          },
        ]
      }
      digital_learning_state: {
        Row: {
          last_lesson_id: string | null
          order_id: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          last_lesson_id?: string | null
          order_id: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          last_lesson_id?: string | null
          order_id?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_learning_state_last_lesson_id_fkey"
            columns: ["last_lesson_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learning_state_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "digital_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_learning_state_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_lesson_progress: {
        Row: {
          completed_at: string
          lesson_id: string
          order_id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          lesson_id: string
          order_id: string
          organization_id: string
        }
        Update: {
          completed_at?: string
          lesson_id?: string
          order_id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_lesson_progress_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "digital_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_lesson_progress_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_lessons: {
        Row: {
          content: string
          created_at: string
          id: string
          is_free: boolean
          is_published: boolean
          module_id: string
          organization_id: string
          position: number
          product_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          module_id: string
          organization_id: string
          position?: number
          product_id: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_free?: boolean
          is_published?: boolean
          module_id?: string
          organization_id?: string
          position?: number
          product_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "digital_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_lessons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_lessons_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_modules: {
        Row: {
          created_at: string
          description: string
          id: string
          organization_id: string
          position: number
          product_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          organization_id: string
          position?: number
          product_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          organization_id?: string
          position?: number
          product_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_modules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_modules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_order_claims: {
        Row: {
          created_at: string
          order_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          order_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          order_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_order_claims_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "digital_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_orders: {
        Row: {
          access_token: string
          amount: number
          buyer_email: string
          buyer_name: string
          buyer_phone: string
          created_at: string
          currency: string
          id: string
          organization_id: string
          paid_at: string | null
          product_id: string | null
          product_title: string
          product_type: string
          raw_event: Json | null
          session_id: string | null
          status: string
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          amount: number
          buyer_email?: string
          buyer_name: string
          buyer_phone: string
          created_at?: string
          currency?: string
          id?: string
          organization_id: string
          paid_at?: string | null
          product_id?: string | null
          product_title: string
          product_type?: string
          raw_event?: Json | null
          session_id?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          amount?: number
          buyer_email?: string
          buyer_name?: string
          buyer_phone?: string
          created_at?: string
          currency?: string
          id?: string
          organization_id?: string
          paid_at?: string | null
          product_id?: string | null
          product_title?: string
          product_type?: string
          raw_event?: Json | null
          session_id?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_products: {
        Row: {
          category_id: string | null
          cover_path: string | null
          created_at: string
          created_by: string | null
          description: string
          file_name: string | null
          file_path: string | null
          id: string
          organization_id: string
          page_config: Json | null
          price: number
          product_type: string
          slug: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          organization_id: string
          page_config?: Json | null
          price?: number
          product_type?: string
          slug?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          organization_id?: string
          page_config?: Json | null
          price?: number
          product_type?: string
          slug?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "digital_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_resources: {
        Row: {
          created_at: string
          description: string
          file_name: string | null
          file_path: string | null
          id: string
          kind: string
          lesson_id: string | null
          mime_type: string | null
          name: string
          organization_id: string
          position: number
          product_id: string
          role: string
          size_bytes: number | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          kind: string
          lesson_id?: string | null
          mime_type?: string | null
          name: string
          organization_id: string
          position?: number
          product_id: string
          role?: string
          size_bytes?: number | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          file_name?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          lesson_id?: string | null
          mime_type?: string | null
          name?: string
          organization_id?: string
          position?: number
          product_id?: string
          role?: string
          size_bytes?: number | null
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "digital_resources_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "digital_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_resources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "digital_resources_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          id: string
          label: string
          organization_id: string
          spent_on: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          organization_id?: string
          spent_on?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          organization_id?: string
          spent_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventories: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string
          organization_id: string
          status: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          organization_id: string
          status?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          organization_id?: string
          status?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_lines: {
        Row: {
          counted: number | null
          expected: number
          id: string
          inventory_id: string
          item_name: string
          organization_id: string
          product_id: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          counted?: number | null
          expected: number
          id?: string
          inventory_id: string
          item_name: string
          organization_id: string
          product_id?: string | null
          variant_id?: string | null
        }
        Update: {
          counted?: number | null
          expected?: number
          id?: string
          inventory_id?: string
          item_name?: string
          organization_id?: string
          product_id?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_lines_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "inventories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_lines_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_lines_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      online_orders: {
        Row: {
          amount: number
          cash_collected: number
          channel: string
          courier_id: string | null
          created_at: string
          created_by: string | null
          customer_name: string
          customer_phone: string
          delivery_fee: number
          delivery_zone: string
          id: string
          items: string
          order_items: NonNullable<Json>
          organization_id: string
          remitted_at: string | null
          status: string
          stock_applied: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cash_collected?: number
          channel?: string
          courier_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_name: string
          customer_phone?: string
          delivery_fee?: number
          delivery_zone?: string
          id?: string
          items: string
          order_items?: NonNullable<Json>
          organization_id?: string
          remitted_at?: string | null
          status?: string
          stock_applied?: boolean
          updated_at?: string
        }
        Update: {
          amount?: number
          cash_collected?: number
          channel?: string
          courier_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_name?: string
          customer_phone?: string
          delivery_fee?: number
          delivery_zone?: string
          id?: string
          items?: string
          order_items?: NonNullable<Json>
          organization_id?: string
          remitted_at?: string | null
          status?: string
          stock_applied?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "online_orders_courier_id_fkey"
            columns: ["courier_id"]
            isOneToOne: false
            referencedRelation: "couriers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "online_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          display_name: string
          email: string
          organization_id: string
          role: Database["public"]["Enums"]["shop_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          email?: string
          organization_id: string
          role?: Database["public"]["Enums"]["shop_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          email?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["shop_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          account_type: string
          address: string
          business_mode: string
          contact: string
          created_at: string
          id: string
          logo_url: string
          name: string
          owner_id: string
          plan: string
          referral_code: string
          slogan: string
          space_chosen_at: string | null
          subscription_active: boolean
          subscription_ends_at: string | null
          subscription_started_at: string | null
          trial_ends_at: string
        }
        ComputedFields: never
        Insert: {
          account_type?: string
          address?: string
          business_mode?: string
          contact?: string
          created_at?: string
          id?: string
          logo_url?: string
          name?: string
          owner_id: string
          plan?: string
          referral_code?: string
          slogan?: string
          space_chosen_at?: string | null
          subscription_active?: boolean
          subscription_ends_at?: string | null
          subscription_started_at?: string | null
          trial_ends_at?: string
        }
        Update: {
          account_type?: string
          address?: string
          business_mode?: string
          contact?: string
          created_at?: string
          id?: string
          logo_url?: string
          name?: string
          owner_id?: string
          plan?: string
          referral_code?: string
          slogan?: string
          space_chosen_at?: string | null
          subscription_active?: boolean
          subscription_ends_at?: string | null
          subscription_started_at?: string | null
          trial_ends_at?: string
        }
        Relationships: []
      }
      payment_checkouts: {
        Row: {
          amount: number
          billing: string
          created_at: string
          created_by: string | null
          currency: string
          duration_days: number | null
          id: string
          months: number
          organization_id: string
          paid_at: string | null
          plan: string
          provider: string
          provider_ref: string | null
          raw_event: Json | null
          session_id: string | null
          status: string
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing: string
          created_at?: string
          created_by?: string | null
          currency?: string
          duration_days?: number | null
          id?: string
          months: number
          organization_id: string
          paid_at?: string | null
          plan: string
          provider?: string
          provider_ref?: string | null
          raw_event?: Json | null
          session_id?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          billing?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          duration_days?: number | null
          id?: string
          months?: number
          organization_id?: string
          paid_at?: string | null
          plan?: string
          provider?: string
          provider_ref?: string | null
          raw_event?: Json | null
          session_id?: string | null
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_checkouts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_settings: {
        Row: {
          contact_email: string
          contact_whatsapp: string
          id: boolean
          payment_instructions: string
          price_amount: number
          price_period: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string
          contact_whatsapp?: string
          id?: boolean
          payment_instructions?: string
          price_amount?: number
          price_period?: string
          updated_at?: string
        }
        Update: {
          contact_email?: string
          contact_whatsapp?: string
          id?: boolean
          payment_instructions?: string
          price_amount?: number
          price_period?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id?: string
          parent_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      product_units: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_units_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          attributes: NonNullable<Json>
          barcode: string
          created_at: string
          id: string
          is_archived: boolean
          low_stock_threshold: number
          name: string
          organization_id: string
          product_id: string
          purchase_price: number | null
          sale_price: number | null
          sku: string
          stock: number
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          barcode?: string
          created_at?: string
          id?: string
          is_archived?: boolean
          low_stock_threshold?: number
          name: string
          organization_id?: string
          product_id: string
          purchase_price?: number | null
          sale_price?: number | null
          sku?: string
          stock?: number
        }
        Update: {
          attributes?: NonNullable<Json>
          barcode?: string
          created_at?: string
          id?: string
          is_archived?: boolean
          low_stock_threshold?: number
          name?: string
          organization_id?: string
          product_id?: string
          purchase_price?: number | null
          sale_price?: number | null
          sku?: string
          stock?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          allow_negative_stock: boolean
          barcode: string
          category_id: string | null
          created_at: string
          description: string
          has_variants: boolean
          id: string
          image_url: string
          is_archived: boolean
          low_stock_threshold: number
          name: string
          purchase_price: number
          sale_price: number
          sku: string
          stock: number
          unit: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allow_negative_stock?: boolean
          barcode?: string
          category_id?: string | null
          created_at?: string
          description?: string
          has_variants?: boolean
          id?: string
          image_url?: string
          is_archived?: boolean
          low_stock_threshold?: number
          name: string
          purchase_price?: number
          sale_price?: number
          sku?: string
          stock?: number
          unit?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          allow_negative_stock?: boolean
          barcode?: string
          category_id?: string | null
          created_at?: string
          description?: string
          has_variants?: boolean
          id?: string
          image_url?: string
          is_archived?: boolean
          low_stock_threshold?: number
          name?: string
          purchase_price?: number
          sale_price?: number
          sku?: string
          stock?: number
          unit?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_fk"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_org_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string
          contact: string
          created_at: string
          email: string
          full_name: string
          id: string
          is_suspended: boolean
          logo_url: string
          shop_name: string
          slogan: string
          subscription_active: boolean
          subscription_ends_at: string | null
          suspended_at: string | null
          trial_ends_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          contact?: string
          created_at?: string
          email?: string
          full_name?: string
          id: string
          is_suspended?: boolean
          logo_url?: string
          shop_name?: string
          slogan?: string
          subscription_active?: boolean
          subscription_ends_at?: string | null
          suspended_at?: string | null
          trial_ends_at?: string
        }
        Update: {
          address?: string
          contact?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_suspended?: boolean
          logo_url?: string
          shop_name?: string
          slogan?: string
          subscription_active?: boolean
          subscription_ends_at?: string | null
          suspended_at?: string | null
          trial_ends_at?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referred_org: string
          referrer_org: string
          reward_months: number
          rewarded_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referred_org: string
          referrer_org: string
          reward_months?: number
          rewarded_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          referred_org?: string
          referrer_org?: string
          reward_months?: number
          rewarded_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_org_fkey"
            columns: ["referred_org"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referrer_org_fkey"
            columns: ["referrer_org"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_items: {
        Row: {
          id: string
          product_id: string | null
          product_name: string
          quantity: number
          returned_quantity: number
          sale_id: string
          unit_cost: number
          unit_price: number
          user_id: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          product_id?: string | null
          product_name: string
          quantity: number
          returned_quantity?: number
          sale_id: string
          unit_cost: number
          unit_price: number
          user_id: string
          variant_id?: string | null
        }
        Update: {
          id?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          returned_quantity?: number
          sale_id?: string
          unit_cost?: number
          unit_price?: number
          user_id?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_items_org_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "debts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_returns: {
        Row: {
          amount: number
          created_at: string
          id: string
          organization_id: string
          quantity: number
          reason: string
          restocked: boolean
          sale_id: string
          sale_item_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          organization_id: string
          quantity: number
          reason?: string
          restocked: boolean
          sale_id: string
          sale_item_id: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          organization_id?: string
          quantity?: number
          reason?: string
          restocked?: boolean
          sale_id?: string
          sale_item_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_returns_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_returns_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "debts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_returns_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_returns_sale_item_id_fkey"
            columns: ["sale_item_id"]
            isOneToOne: false
            referencedRelation: "sale_items"
            referencedColumns: ["id"]
          },
        ]
      }
      sales: {
        Row: {
          created_at: string
          customer_id: string | null
          id: string
          is_credit: boolean
          items_count: number
          profit: number
          seller_id: string | null
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          id?: string
          is_credit?: boolean
          items_count?: number
          profit?: number
          seller_id?: string | null
          total?: number
          user_id?: string
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          id?: string
          is_credit?: boolean
          items_count?: number
          profit?: number
          seller_id?: string | null
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_org_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_members: {
        Row: {
          created_at: string
          display_name: string
          email: string
          role: Database["public"]["Enums"]["shop_role"]
          shop_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          email?: string
          role?: Database["public"]["Enums"]["shop_role"]
          shop_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          email?: string
          role?: Database["public"]["Enums"]["shop_role"]
          shop_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_members_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          created_at: string
          id: string
          item_name: string
          kind: string
          organization_id: string
          product_id: string | null
          quantity: number
          reason: string
          ref_id: string | null
          stock_after: number
          user_id: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_name?: string
          kind: string
          organization_id: string
          product_id?: string | null
          quantity: number
          reason?: string
          ref_id?: string | null
          stock_after: number
          user_id?: string | null
          variant_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          item_name?: string
          kind?: string
          organization_id?: string
          product_id?: string | null
          quantity?: number
          reason?: string
          ref_id?: string | null
          stock_after?: number
          user_id?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          method: string
          note: string
          recorded_by: string | null
          shop_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          method?: string
          note?: string
          recorded_by?: string | null
          shop_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          method?: string
          note?: string
          recorded_by?: string | null
          shop_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_payments_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      debt_payments: {
        Row: {
          amount: number | null
          created_at: string | null
          customer_id: string | null
          id: string | null
          organization_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string | null
          organization_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string | null
          organization_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "credit_payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_payments_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      debts: {
        Row: {
          amount: number | null
          created_at: string | null
          customer_id: string | null
          id: string | null
          organization_id: string | null
          seller_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string | null
          organization_id?: string | null
          seller_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          customer_id?: string | null
          id?: string | null
          organization_id?: string | null
          seller_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_org_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      add_manual_debt: {
        Args: { _amount: number; _items: string; _name: string; _phone: string }
        Returns: string
      }
      claim_referral: { Args: { _code: string }; Returns: boolean }
      close_inventory: {
        Args: { _inventory: string; _validate: boolean }
        Returns: number
      }
      create_credit_sale: {
        Args: { _customer_id: string; _items: Json }
        Returns: string
      }
      create_sale: { Args: { _items: Json }; Returns: string }
      creator_slug_available: {
        Args: { _kind: string; _product_id?: string; _slug: string }
        Returns: boolean
      }
      current_shop: { Args: Record<PropertyKey, never>; Returns: string }
      customer_debt: { Args: { _cid: string }; Returns: number }
      has_access: { Args: { _uid: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_platform_user: { Args: { _uid: string }; Returns: boolean }
      is_shop_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      mark_checkout_paid: {
        Args: {
          _checkout: string
          _event: Json
          _method: string
          _provider_ref: string
        }
        Returns: boolean
      }
      my_referrals: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          joined_at: string
          reward_months: number
          rewarded_at: string
          shop_name: string
          status: string
        }[]
      }
      public_creator_store: { Args: { _slug: string }; Returns: Json }
      public_digital_product: {
        Args: { _identifier: string }
        Returns: {
          cover_path: string
          description: string
          id: string
          price: number
          shop_name: string
          slug: string
          title: string
        }[]
      }
      public_digital_product_v2: {
        Args: { _identifier: string }
        Returns: {
          cover_path: string
          description: string
          id: string
          price: number
          product_type: string
          shop_name: string
          slug: string
          title: string
        }[]
      }
      public_digital_product_v3: {
        Args: { _identifier: string }
        Returns: {
          cover_path: string
          description: string
          id: string
          page_config: Json
          price: number
          product_type: string
          shop_name: string
          slug: string
          title: string
        }[]
      }
      record_learner_activity: {
        Args: {
          _action: string
          _lesson: string
          _organization: string
          _product: string
          _user: string
        }
        Returns: undefined
      }
      record_payment: {
        Args: { _amount: number; _customer_id: string }
        Returns: string
      }
      record_stock_movement: {
        Args: {
          _kind: string
          _product: string
          _quantity: number
          _reason: string
          _variant: string
        }
        Returns: number
      }
      return_sale_item: {
        Args: {
          _quantity: number
          _reason: string
          _restock: boolean
          _sale_item: string
        }
        Returns: string
      }
      shop_has_premium: { Args: { _org: string }; Returns: boolean }
      start_inventory: { Args: { _note: string }; Returns: string }
      valid_public_slug: { Args: { _slug: string }; Returns: boolean }
    }
    Enums: {
      app_role: "super_admin"
      shop_role: "admin" | "cashier"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin"],
      shop_role: ["admin", "cashier"],
    },
  },
} as const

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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ad_clicks: {
        Row: {
          ad_name: string
          clicked_at: string
          id: string
          page_path: string | null
          placement_key: string | null
          sponsor_campaign_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_name: string
          clicked_at?: string
          id?: string
          page_path?: string | null
          placement_key?: string | null
          sponsor_campaign_id?: string | null
        }
        Update: {
          ad_name?: string
          clicked_at?: string
          id?: string
          page_path?: string | null
          placement_key?: string | null
          sponsor_campaign_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_clicks_sponsor_campaign_id_fkey"
            columns: ["sponsor_campaign_id"]
            isOneToOne: false
            referencedRelation: "sponsor_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_inquiries: {
        Row: {
          admin_notes: string | null
          company: string | null
          created_at: string
          email: string
          id: string
          last_admin_action_at: string | null
          lost_at: string | null
          message: string
          metadata: NonNullable<Json>
          monthly_budget: string | null
          name: string
          next_action: string
          page_path: string | null
          pipeline_status: string
          proposal_sent_at: string | null
          sold_at: string | null
          sponsor_type: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          email: string
          id?: string
          last_admin_action_at?: string | null
          lost_at?: string | null
          message: string
          metadata?: NonNullable<Json>
          monthly_budget?: string | null
          name: string
          next_action?: string
          page_path?: string | null
          pipeline_status?: string
          proposal_sent_at?: string | null
          sold_at?: string | null
          sponsor_type?: string | null
          website?: string | null
        }
        Update: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          last_admin_action_at?: string | null
          lost_at?: string | null
          message?: string
          metadata?: NonNullable<Json>
          monthly_budget?: string | null
          name?: string
          next_action?: string
          page_path?: string | null
          pipeline_status?: string
          proposal_sent_at?: string | null
          sold_at?: string | null
          sponsor_type?: string | null
          website?: string | null
        }
        Relationships: []
      }
      article_views: {
        Row: {
          article_slug: string
          id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          article_slug: string
          id?: string
          viewed_at?: string
        }
        Update: {
          article_slug?: string
          id?: string
          viewed_at?: string
        }
        Relationships: []
      }
      articles_metadata: {
        Row: {
          description: string
          image_url: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description: string
          image_url: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          description?: string
          image_url?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      assessment_followup_templates: {
        Row: {
          assessment_result: string
          body_markdown: string
          created_at: string
          day_offset: number
          id: string
          preview_text: string
          primary_cta_href: string
          primary_cta_label: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          assessment_result: string
          body_markdown: string
          created_at?: string
          day_offset: number
          id?: string
          preview_text: string
          primary_cta_href: string
          primary_cta_label: string
          subject: string
        }
        Update: {
          assessment_result?: string
          body_markdown?: string
          created_at?: string
          day_offset?: number
          id?: string
          preview_text?: string
          primary_cta_href?: string
          primary_cta_label?: string
          subject?: string
        }
        Relationships: []
      }
      assessment_leads: {
        Row: {
          answers: NonNullable<Json>
          assessment_result: string
          email: string
          first_name: string | null
          id: string
          last_result_at: string
          recommended_offer: string | null
          source: string
          subscribed_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          assessment_result: string
          email: string
          first_name?: string | null
          id?: string
          last_result_at?: string
          recommended_offer?: string | null
          source?: string
          subscribed_at?: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          assessment_result?: string
          email?: string
          first_name?: string | null
          id?: string
          last_result_at?: string
          recommended_offer?: string | null
          source?: string
          subscribed_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      consultation_followup_queue: {
        Row: {
          body_markdown: string
          consultation_lead_id: string | null
          created_at: string
          email: string
          error_message: string | null
          id: string
          lead_intent: string | null
          lead_tier: string
          metadata: NonNullable<Json>
          name: string | null
          preview_text: string | null
          primary_cta_href: string | null
          primary_cta_label: string | null
          scheduled_for: string
          sent_at: string | null
          sequence_step: number
          skipped_at: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          body_markdown: string
          consultation_lead_id?: string | null
          created_at?: string
          email: string
          error_message?: string | null
          id?: string
          lead_intent?: string | null
          lead_tier?: string
          metadata?: NonNullable<Json>
          name?: string | null
          preview_text?: string | null
          primary_cta_href?: string | null
          primary_cta_label?: string | null
          scheduled_for: string
          sent_at?: string | null
          sequence_step: number
          skipped_at?: string | null
          subject: string
        }
        Update: {
          body_markdown?: string
          consultation_lead_id?: string | null
          created_at?: string
          email?: string
          error_message?: string | null
          id?: string
          lead_intent?: string | null
          lead_tier?: string
          metadata?: NonNullable<Json>
          name?: string | null
          preview_text?: string | null
          primary_cta_href?: string | null
          primary_cta_label?: string | null
          scheduled_for?: string
          sent_at?: string | null
          sequence_step?: number
          skipped_at?: string | null
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_followup_queue_consultation_lead_id_fkey"
            columns: ["consultation_lead_id"]
            isOneToOne: false
            referencedRelation: "consultation_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      consultation_leads: {
        Row: {
          admin_notes: string | null
          booked_at: string | null
          closed_at: string | null
          concern: string | null
          contacted_at: string | null
          created_at: string
          email: string
          first_name: string | null
          followup_status: string
          followups_paused_at: string | null
          id: string
          last_admin_action_at: string | null
          last_followup_at: string | null
          lead_intent: string | null
          lead_reasons: string[]
          lead_score: number
          lead_tier: string
          lost_at: string | null
          message: string
          metadata: NonNullable<Json>
          name: string
          next_action: string
          next_action_due_at: string | null
          next_followup_at: string | null
          page_path: string | null
          phone: string | null
          pipeline_status: string
          relationship: string | null
          source: string
          treatment_history: string | null
          urgency: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          booked_at?: string | null
          closed_at?: string | null
          concern?: string | null
          contacted_at?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          followup_status?: string
          followups_paused_at?: string | null
          id?: string
          last_admin_action_at?: string | null
          last_followup_at?: string | null
          lead_intent?: string | null
          lead_reasons?: string[]
          lead_score?: number
          lead_tier?: string
          lost_at?: string | null
          message: string
          metadata?: NonNullable<Json>
          name: string
          next_action?: string
          next_action_due_at?: string | null
          next_followup_at?: string | null
          page_path?: string | null
          phone?: string | null
          pipeline_status?: string
          relationship?: string | null
          source?: string
          treatment_history?: string | null
          urgency?: string | null
        }
        Update: {
          admin_notes?: string | null
          booked_at?: string | null
          closed_at?: string | null
          concern?: string | null
          contacted_at?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          followup_status?: string
          followups_paused_at?: string | null
          id?: string
          last_admin_action_at?: string | null
          last_followup_at?: string | null
          lead_intent?: string | null
          lead_reasons?: string[]
          lead_score?: number
          lead_tier?: string
          lost_at?: string | null
          message?: string
          metadata?: NonNullable<Json>
          name?: string
          next_action?: string
          next_action_due_at?: string | null
          next_followup_at?: string | null
          page_path?: string | null
          phone?: string | null
          pipeline_status?: string
          relationship?: string | null
          source?: string
          treatment_history?: string | null
          urgency?: string | null
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          course_name: string
          current_lesson: number
          email: string
          enrolled_at: string
          first_name: string | null
          id: string
          is_active: boolean
          last_email_sent_at: string | null
          next_email_at: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_name?: string
          current_lesson?: number
          email: string
          enrolled_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_email_sent_at?: string | null
          next_email_at?: string | null
        }
        Update: {
          completed_at?: string | null
          course_name?: string
          current_lesson?: number
          email?: string
          enrolled_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_email_sent_at?: string | null
          next_email_at?: string | null
        }
        Relationships: []
      }
      crm_contacts: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          notes: string | null
          phone: string | null
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          tags?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          tags?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      email_campaigns: {
        Row: {
          body_html: string
          campaign_type: string
          created_at: string
          created_by: string | null
          failed_count: number
          id: string
          recipients: string[]
          sent_at: string | null
          sent_count: number
          subject: string
        }
        ComputedFields: never
        Insert: {
          body_html: string
          campaign_type?: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          recipients?: string[]
          sent_at?: string | null
          sent_count?: number
          subject: string
        }
        Update: {
          body_html?: string
          campaign_type?: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          recipients?: string[]
          sent_at?: string | null
          sent_count?: number
          subject?: string
        }
        Relationships: []
      }
      funnel_events: {
        Row: {
          article_slug: string | null
          assessment_result: string | null
          created_at: string
          event_name: string
          id: string
          metadata: NonNullable<Json>
          offer_slug: string | null
          page_path: string | null
          page_title: string | null
          referrer: string | null
          source: string | null
          target_href: string | null
        }
        ComputedFields: never
        Insert: {
          article_slug?: string | null
          assessment_result?: string | null
          created_at?: string
          event_name: string
          id?: string
          metadata?: NonNullable<Json>
          offer_slug?: string | null
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          source?: string | null
          target_href?: string | null
        }
        Update: {
          article_slug?: string | null
          assessment_result?: string | null
          created_at?: string
          event_name?: string
          id?: string
          metadata?: NonNullable<Json>
          offer_slug?: string | null
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          source?: string | null
          target_href?: string | null
        }
        Relationships: []
      }
      lead_magnet_downloads: {
        Row: {
          article_slug: string | null
          downloaded_at: string
          email: string
          first_name: string | null
          hub_slug: string | null
          id: string
          lead_magnet_slug: string
          lead_magnet_source: string | null
          metadata: NonNullable<Json>
          page_path: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          article_slug?: string | null
          downloaded_at?: string
          email: string
          first_name?: string | null
          hub_slug?: string | null
          id?: string
          lead_magnet_slug: string
          lead_magnet_source?: string | null
          metadata?: NonNullable<Json>
          page_path?: string | null
          updated_at?: string
        }
        Update: {
          article_slug?: string | null
          downloaded_at?: string
          email?: string
          first_name?: string | null
          hub_slug?: string | null
          id?: string
          lead_magnet_slug?: string
          lead_magnet_source?: string | null
          metadata?: NonNullable<Json>
          page_path?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_optin_attempts: {
        Row: {
          confirmed_at: string | null
          context: NonNullable<Json>
          created_at: string
          email: string
          expires_at: string
          first_name: string | null
          id: string
          mailchimp_member_id: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          context?: NonNullable<Json>
          created_at?: string
          email: string
          expires_at?: string
          first_name?: string | null
          id?: string
          mailchimp_member_id?: string | null
        }
        Update: {
          confirmed_at?: string | null
          context?: NonNullable<Json>
          created_at?: string
          email?: string
          expires_at?: string
          first_name?: string | null
          id?: string
          mailchimp_member_id?: string | null
        }
        Relationships: []
      }
      press_feed: {
        Row: {
          episodes: NonNullable<Json>
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          episodes?: NonNullable<Json>
          id?: number
          updated_at?: string
        }
        Update: {
          episodes?: NonNullable<Json>
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      spine_outbox: {
        Row: {
          attempts: number
          created_at: string
          event_name: string
          id: number
          idempotency_key: string | null
          last_error: string | null
          payload: NonNullable<Json>
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          event_name: string
          id?: never
          idempotency_key?: string | null
          last_error?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          event_name?: string
          id?: never
          idempotency_key?: string | null
          last_error?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
        }
        Relationships: []
      }
      sponsor_campaigns: {
        Row: {
          campaign_name: string
          created_at: string
          creative_body: string | null
          creative_headline: string
          creative_image_url: string | null
          ends_on: string | null
          id: string
          monthly_rate: number | null
          placement_key: string
          sponsor_id: string
          starts_on: string | null
          status: string
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_name: string
          created_at?: string
          creative_body?: string | null
          creative_headline: string
          creative_image_url?: string | null
          ends_on?: string | null
          id?: string
          monthly_rate?: number | null
          placement_key: string
          sponsor_id: string
          starts_on?: string | null
          status?: string
          target_url: string
          updated_at?: string
        }
        Update: {
          campaign_name?: string
          created_at?: string
          creative_body?: string | null
          creative_headline?: string
          creative_image_url?: string | null
          ends_on?: string | null
          id?: string
          monthly_rate?: number | null
          placement_key?: string
          sponsor_id?: string
          starts_on?: string | null
          status?: string
          target_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsor_campaigns_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsors"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsor_impressions: {
        Row: {
          article_slug: string | null
          id: string
          page_path: string | null
          placement_key: string
          sponsor_campaign_id: string | null
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          article_slug?: string | null
          id?: string
          page_path?: string | null
          placement_key: string
          sponsor_campaign_id?: string | null
          viewed_at?: string
        }
        Update: {
          article_slug?: string | null
          id?: string
          page_path?: string | null
          placement_key?: string
          sponsor_campaign_id?: string | null
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsor_impressions_sponsor_campaign_id_fkey"
            columns: ["sponsor_campaign_id"]
            isOneToOne: false
            referencedRelation: "sponsor_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsors: {
        Row: {
          category: string | null
          contact_email: string | null
          contact_name: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          status: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          status?: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          status?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          email: string
          first_name: string | null
          id: string
          is_active: boolean
          subscribed_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Update: {
          email?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Relationships: []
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
      weekly_owner_summaries: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          period_end: string
          period_start: string
          sent_at: string | null
          sent_to: string
          subject: string
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          period_end: string
          period_start: string
          sent_at?: string | null
          sent_to: string
          subject: string
          summary?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          period_end?: string
          period_start?: string
          sent_at?: string | null
          sent_to?: string
          subject?: string
          summary?: NonNullable<Json>
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      finalize_confirmed_newsletter_optin: {
        Args: {
          p_email: string
          p_first_name: string
          p_mailchimp_member_id: string
        }
        Returns: Json
      }
      get_article_view_counts: {
        Args: { limit_count?: number }
        Returns: {
          article_slug: string
          view_count: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const

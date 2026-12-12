// Generated from the delta-health Supabase project schema.
// Regenerate with `mcp__Supabase__generate_typescript_types` after any migration.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      appointments: {
        Row: {
          created_at: string;
          date: string;
          doctor_id: string;
          id: string;
          linked_va_appointment_id: string | null;
          reason_for_visit: string;
          rescheduled_from_id: string | null;
          status: string;
          user_id: string;
          what_happened: string | null;
        };
        Insert: {
          created_at?: string;
          date: string;
          doctor_id: string;
          id?: string;
          linked_va_appointment_id?: string | null;
          reason_for_visit: string;
          rescheduled_from_id?: string | null;
          status: string;
          user_id: string;
          what_happened?: string | null;
        };
        Update: {
          created_at?: string;
          date?: string;
          doctor_id?: string;
          id?: string;
          linked_va_appointment_id?: string | null;
          reason_for_visit?: string;
          rescheduled_from_id?: string | null;
          status?: string;
          user_id?: string;
          what_happened?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "appointments_doctor_id_fkey";
            columns: ["doctor_id"];
            isOneToOne: false;
            referencedRelation: "doctors";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appointments_rescheduled_from_id_fkey";
            columns: ["rescheduled_from_id"];
            isOneToOne: false;
            referencedRelation: "appointments";
            referencedColumns: ["id"];
          },
        ];
      };
      doctors: {
        Row: {
          address: string | null;
          created_at: string;
          email: string | null;
          facility: string;
          id: string;
          is_va: boolean;
          name: string;
          notes: string | null;
          phone: string | null;
          specialty: string;
          user_id: string;
        };
        Insert: {
          address?: string | null;
          created_at?: string;
          email?: string | null;
          facility: string;
          id?: string;
          is_va: boolean;
          name: string;
          notes?: string | null;
          phone?: string | null;
          specialty: string;
          user_id: string;
        };
        Update: {
          address?: string | null;
          created_at?: string;
          email?: string | null;
          facility?: string;
          id?: string;
          is_va?: boolean;
          name?: string;
          notes?: string | null;
          phone?: string | null;
          specialty?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      medications: {
        Row: {
          active: boolean;
          created_at: string;
          dosage: string;
          end_date: string | null;
          frequency: string;
          id: string;
          name: string;
          notes: string | null;
          prescribed_at_appointment_id: string | null;
          prescribing_doctor_id: string;
          start_date: string;
          user_id: string;
        };
        Insert: {
          active?: boolean;
          created_at?: string;
          dosage: string;
          end_date?: string | null;
          frequency: string;
          id?: string;
          name: string;
          notes?: string | null;
          prescribed_at_appointment_id?: string | null;
          prescribing_doctor_id: string;
          start_date: string;
          user_id: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          dosage?: string;
          end_date?: string | null;
          frequency?: string;
          id?: string;
          name?: string;
          notes?: string | null;
          prescribed_at_appointment_id?: string | null;
          prescribing_doctor_id?: string;
          start_date?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "medications_prescribed_at_appointment_id_fkey";
            columns: ["prescribed_at_appointment_id"];
            isOneToOne: false;
            referencedRelation: "appointments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "medications_prescribing_doctor_id_fkey";
            columns: ["prescribing_doctor_id"];
            isOneToOne: false;
            referencedRelation: "doctors";
            referencedColumns: ["id"];
          },
        ];
      };
      next_actions: {
        Row: {
          appointment_id: string | null;
          completed: boolean;
          created_at: string;
          description: string;
          due_date: string | null;
          id: string;
          user_id: string;
        };
        Insert: {
          appointment_id?: string | null;
          completed?: boolean;
          created_at?: string;
          description: string;
          due_date?: string | null;
          id?: string;
          user_id: string;
        };
        Update: {
          appointment_id?: string | null;
          completed?: boolean;
          created_at?: string;
          description?: string;
          due_date?: string | null;
          id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "next_actions_appointment_id_fkey";
            columns: ["appointment_id"];
            isOneToOne: false;
            referencedRelation: "appointments";
            referencedColumns: ["id"];
          },
        ];
      };
      va_connections: {
        Row: {
          access_token: string;
          connected_at: string;
          expires_at: string | null;
          refresh_token: string | null;
          scope: string | null;
          user_id: string;
        };
        Insert: {
          access_token: string;
          connected_at?: string;
          expires_at?: string | null;
          refresh_token?: string | null;
          scope?: string | null;
          user_id: string;
        };
        Update: {
          access_token?: string;
          connected_at?: string;
          expires_at?: string | null;
          refresh_token?: string | null;
          scope?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      reschedule_appointment: {
        Args: { new_date: string; original_id: string };
        Returns: Database["public"]["Tables"]["appointments"]["Row"];
      };
      toggle_medication_active: {
        Args: { medication_id: string };
        Returns: Database["public"]["Tables"]["medications"]["Row"];
      };
      toggle_next_action: {
        Args: { action_id: string };
        Returns: Database["public"]["Tables"]["next_actions"]["Row"];
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

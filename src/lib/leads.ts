import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type Tables = Database["public"]["Tables"];

/**
 * Insert-only writes for the public forms. Row-level security lets anonymous
 * visitors insert but never read, so we never chain `.select()` here.
 */
const insert = async <T extends keyof Tables>(table: T, row: Tables[T]["Insert"]) => {
  const { error } = await supabase.from(table).insert(row as never);
  if (error) throw new Error(error.message);
};

export const submitContact = (row: Tables["contact_submissions"]["Insert"]) => insert("contact_submissions", row);
export const submitBrandEnquiry = (row: Tables["brand_enquiries"]["Insert"]) => insert("brand_enquiries", row);
export const submitCreatorApplication = (row: Tables["creator_applications"]["Insert"]) => insert("creator_applications", row);

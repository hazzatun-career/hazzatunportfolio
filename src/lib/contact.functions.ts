import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    // This public action permits only validated inserts; no private rows are returned.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error: limitError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", new Date(Date.now() - 60_000).toISOString());
    if (limitError) throw new Error("Your message could not be saved. Please try again.");
    if ((count ?? 0) > 0) throw new Error("Please wait a minute before sending another message.");
    const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
    if (error) throw new Error("Your message could not be saved. Please try again.");
    return { saved: true };
  });

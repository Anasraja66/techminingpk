import { createServerFn } from "@tanstack/react-start";

const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export interface AuditRequestPayload {
  name: string;
  country: string;
  concession: string;
  mineral: string;
  contact: string;
  notes?: string;
}

export interface PartnerRequestPayload {
  name: string;
  company: string;
  use_case: string;
  email: string;
}

type SubmitResult = { ok: true; id?: number } | { ok: false; error: string };

export const submitAuditRequest = createServerFn({ method: "POST" })
  .inputValidator((input: AuditRequestPayload) => input)
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      const res = await fetch(`${BACKEND_URL}/v1/audit-requests`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        return { ok: false, error: "Could not save your request. Please check your details and try again." };
      }
      const body = (await res.json()) as { id?: number };
      return { ok: true, id: body.id };
    } catch (err) {
      console.error("submitAuditRequest failed", err);
      return { ok: false, error: "Server is temporarily unreachable. Please try again shortly." };
    }
  });

export const submitPartnerRequest = createServerFn({ method: "POST" })
  .inputValidator((input: PartnerRequestPayload) => input)
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      const res = await fetch(`${BACKEND_URL}/v1/partner-requests`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        return { ok: false, error: "Could not save your request. Please check your details and try again." };
      }
      const body = (await res.json()) as { id?: number };
      return { ok: true, id: body.id };
    } catch (err) {
      console.error("submitPartnerRequest failed", err);
      return { ok: false, error: "Server is temporarily unreachable. Please try again shortly." };
    }
  });

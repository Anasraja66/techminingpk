import { createServerFn } from "@tanstack/react-start";

import {
  normalizeAdvice,
  validateAdvisorInput,
  type Advice,
  type AdvisorInput,
} from "./advisor";

type AdvisorResult = { ok: true; advice: Advice } | { ok: false; error: string };

const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export const getSiteAdvice = createServerFn({ method: "POST" })
  .inputValidator((input: AdvisorInput) => input)
  .handler(async ({ data }): Promise<AdvisorResult> => {
    const checked = validateAdvisorInput(data);
    if (!checked.ok) return checked;

    try {
      const response = await fetch(`${BACKEND_URL}/v1/advisor`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(checked.value),
      });

      if (!response.ok) {
        if (response.status === 429) {
          return { ok: false, error: "Our advisor is busy right now. Please try again in a minute." };
        }
        return {
          ok: false,
          error: "The advisor couldn't finish this time. Your answers are kept — please try again.",
        };
      }

      const payload = (await response.json()) as { ok?: boolean; advice?: unknown };
      const advice = normalizeAdvice(payload.advice);
      if (advice.recommendations.length === 0) {
        return {
          ok: false,
          error: "We couldn't match a service to that description. Add a few more details and try again.",
        };
      }
      return { ok: true, advice };
    } catch (err) {
      console.error("site advisor failed", err);
      return {
        ok: false,
        error: "Advisor backend is currently unreachable. Please try again or book an Area Audit.",
      };
    }
  });

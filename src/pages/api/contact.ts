/**
 * Contact form API endpoint.
 *
 * Responsibility:
 * - Validate contact submissions and persist/forward them (Supabase wiring in Phase 5).
 */

import type { APIRoute } from 'astro';
import { z } from 'zod';
import { createServiceClient } from '../../infrastructure/supabase/client';

export const prerender = false;

const contactSubmissionSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
});

// TODO: add unit tests for this logic
export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();
  const parsed = contactSubmissionSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!parsed.success) {
    return new Response(JSON.stringify({ error: 'Invalid submission' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const serviceClient = createServiceClient();
  if (!serviceClient) {
    console.error('SUPABASE_SECRET_KEY is not configured; submission dropped.');
    return new Response(JSON.stringify({ error: 'Contact service unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { error } = await serviceClient.from('contact_submissions').insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
  });
  if (error) {
    console.error('Failed to store contact submission', error.message);
    return new Response(JSON.stringify({ error: 'Failed to store submission' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

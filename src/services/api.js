// API service — talks to the real FastAPI backend. No mock data.
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000')
  .replace(/\/$/, '');

export { API_BASE_URL };

export class ApiError extends Error {
  constructor(message, { status = null, fieldErrors = {} } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function parseError(response) {
  let body = null;
  try {
    body = await response.json();
  } catch {
    /* non-JSON error body */
  }
  const fieldErrors = {};
  const details = body?.error?.details;
  if (Array.isArray(details)) {
    for (const item of details) {
      if (item?.field) fieldErrors[item.field] = item.message;
    }
  }
  const message =
    body?.error?.message ??
    (response.status === 422
      ? 'Some fields are invalid. Please check your inputs.'
      : `Request failed (HTTP ${response.status}). Please try again.`);
  return new ApiError(message, { status: response.status, fieldErrors });
}

/**
 * POST the exact 7-feature contract to the backend.
 * Returns { predicted_price, currency } from the trained model.
 */
export async function predictHousePrice(features) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(features),
    });
  } catch {
    throw new ApiError(
      `Cannot reach the backend at ${API_BASE_URL}. ` +
        'Make sure the FastAPI server is running (uvicorn app.main:app --port 8000).',
    );
  }
  if (!response.ok) throw await parseError(response);

  const data = await response.json();
  if (!data?.success || typeof data.predicted_price !== 'number') {
    throw new ApiError('Unexpected response from the backend. Please try again.');
  }
  return data;
}

/** GET /health — used for the backend status indicator. */
export async function checkBackendHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) return { online: false, modelLoaded: false };
    const data = await response.json();
    return { online: true, modelLoaded: Boolean(data.model_loaded) };
  } catch {
    return { online: false, modelLoaded: false };
  }
}

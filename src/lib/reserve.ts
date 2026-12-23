import { workshopContent } from '../content/workshop'

export interface ReservationRequest {
  fullName: string
  email: string
  workflow: string
  consent: boolean
}

export type ReservationResult =
  | { ok: true; demo: boolean }
  | { ok: false; error: string }

const DEMO_DELAY_MS = 700

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function failure(): ReservationResult {
  return { ok: false, error: workshopContent.reservationDialog.error }
}

/**
 * Submits a reservation request.
 *
 * In demo mode (the current build) this only waits locally and resolves
 * without calling fetch, storage, cookies, or any logging. The live branch
 * below is the extension point for a future `reserve.endpoint`.
 */
export async function submitReservation(
  request: ReservationRequest,
): Promise<ReservationResult> {
  const isDemo = workshopContent.isDemo || workshopContent.reserve.mode === 'demo'

  if (isDemo) {
    await wait(DEMO_DELAY_MS)
    return { ok: true, demo: true }
  }

  const endpoint = workshopContent.reserve.endpoint
  if (!endpoint) {
    return failure()
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(request),
    })
    if (!response.ok) {
      return failure()
    }
    return { ok: true, demo: false }
  } catch {
    return failure()
  }
}

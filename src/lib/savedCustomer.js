// Device-local "Remember my details" storage for checkout.
// Every access is wrapped in try/catch: private browsing and some in-app
// browsers (Instagram, Facebook) throw on localStorage access. If storage is
// unavailable, these functions quietly no-op and checkout behaves as before.

const STORAGE_KEY = 'fricaa-customer-details'
const VERSION = 1

export function loadSavedCustomer() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || parsed.v !== VERSION) return null
    return {
      name: parsed.name ?? '',
      email: parsed.email ?? '',
      phone: parsed.phone ?? '',
      address: parsed.address ?? '',
      // Apartment/unit line is kept separate from the street address at
      // checkout (see CheckoutPage addressLine2), so it's stored separately too.
      unit: parsed.unit ?? '',
    }
  } catch {
    return null
  }
}

export function saveCustomer({ name, email, phone, address, unit }) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: VERSION, name, email, phone, address, unit: unit ?? '' })
    )
  } catch {
    // storage unavailable — ignore
  }
}

export function clearSavedCustomer() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // storage unavailable — ignore
  }
}

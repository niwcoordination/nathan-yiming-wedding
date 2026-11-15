import type { MemberResponse, Household, HouseholdMember, GuestLookupCriteria } from "./components/Interfaces";

/**
 * Encrypts and hashes the guest's name locally using client-side Web Crypto.
 */
export async function hashName(firstName: string, lastName: string): Promise<string> {
  const hashKey = `${firstName.toLowerCase().trim()}${lastName.toLowerCase().trim()}`;
  const data = new TextEncoder().encode(hashKey);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Target the secure background subdomain mapping directly
const API_URL = "https://rsvp.yimingandnathan.com";

/**
 * Searches the guest database via the secure proxy tunnel using the hashed name.
 */
export async function lookupGuest({ firstName, lastName, guestId }: GuestLookupCriteria): Promise<Household | null | Error> {
  try {
    if (firstName && lastName) {
      guestId = await hashName(firstName, lastName);
    }

    if (!guestId) return null;

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId })
    });

    

    if (!response.ok) {
      throw new Error("Failed server communication");
    }

    const data = await response.json();
    return data as Household | null;

  } catch (error) {
    console.error("Error looking up guest:", error);
    return Error("Failed to look up guest. Please try again later.");
  }
}

/**
 * Transmits the structural attendance patch safely to the database over HTTPS.
 */
export async function submitRsvp(
  responses: Record<string, MemberResponse>
): Promise<void> {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ responses })
    });

    if (!response.ok) {
      throw new Error("Database update rejected");
    }
  } catch (error: any) {
    console.error("Failed to submit batch RSVP:", error);
    throw new Error(error.message || "Failed to update database.");
  }
}

/**
 * Maps the incoming user database models into local state management.
 */
export function initResponses(members: HouseholdMember[]): Record<string, MemberResponse> {
  return Object.fromEntries(
    members.map((m) => [
      m.id, 
      { rsvp: m.acceptance, dietary: m.dietary ?? "" }
    ])
  );
}

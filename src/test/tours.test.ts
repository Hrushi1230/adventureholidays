import { describe, expect, it } from "vitest";
import { getCompletedTours, getFeaturedUpcomingTour, getTourBySlug, getUpcomingTours, isBookable, tourEnquiryText, tourWhatsappHref, type Tour } from "@/lib/tours";

// Test fixture only — never production content.
const fixture: Tour[] = [
  { id: "c", slug: "late", title: "Late", destination: "X", category: "group-india", startDate: "2026-12-20", status: "sold-out" },
  { id: "a", slug: "early", title: "Early", destination: "Y", category: "group-odisha", startDate: "2026-11-02", status: "booking-open" },
  { id: "d", slug: "done", title: "Done", destination: "Z", category: "group-india", startDate: "2025-01-01", status: "completed" },
  { id: "b", slug: "feat", title: "Feat", destination: "W", category: "group-india", startDate: "2026-12-01", status: "few-seats", featured: true },
];

describe("tour helpers", () => {
  it("keeps Andaman archived but out of Upcoming Tours", () => {
    const andaman = getTourBySlug("andaman-group-tour-november-2026");
    expect(andaman?.status).toBe("booking-closed");
    if (!andaman) throw new Error("Andaman departure missing");
    expect(isBookable(andaman)).toBe(false);
    expect(getUpcomingTours()).not.toContain(andaman);
    expect(tourEnquiryText(andaman)).toContain("bookings for this departure are closed");
    expect(tourEnquiryText(andaman)).toContain("next available departure");
  });
  it("shows Gujarat, Manali and Kashmir as the upcoming cards in date order", () => {
    expect(getUpcomingTours().map((t) => t.slug)).toEqual([
      "gujarat-divine-tour-december-2026",
      "manali-group-tour-january-2027",
      "kashmir-vaishno-devi-group-tour-february-2027",
    ]);
  });
  it("routes Manali and Kashmir enquiries to their own WhatsApp numbers", () => {
    const manali = getTourBySlug("manali-group-tour-january-2027");
    const kashmir = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    if (!manali || !kashmir) throw new Error("New departures missing");
    expect(isBookable(manali)).toBe(true);
    expect(isBookable(kashmir)).toBe(true);
    expect(tourWhatsappHref(manali)).toContain("https://wa.me/916370899039");
    expect(tourWhatsappHref(kashmir)).toContain("https://wa.me/916370899039");
    expect(tourWhatsappHref(manali)).toContain(encodeURIComponent("Travel Date: 4 Jan 2027"));
    expect(tourWhatsappHref(kashmir)).toContain(encodeURIComponent("Travel Date: 5 Feb 2027 – 16 Feb 2027"));
  });
  it("uses the February Kashmir departure dates and duration", () => {
    const tour = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    expect(tour?.startDate).toBe("2027-02-05");
    expect(tour?.endDate).toBe("2027-02-16");
    expect(tour?.duration).toBe("12 Days / 11 Nights");
    expect(tour?.departureFrom).toBe("Bhubaneswar");
    expect(getTourBySlug("kashmir-group-tour-january-2027")).toBeUndefined();
  });
  it("charges ₹33,500 per adult for Kashmir", () => {
    const tour = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    expect(tour?.pricing?.regularPrice).toBe(33500);
    expect(tour?.pricing?.priceUnit).toBe("adult");
  });
  it("sets Kashmir booking amount to ₹17,500", () => {
    const tour = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    expect(tour?.pricing?.advanceAmount).toBe(17500);
    if (!tour) throw new Error("Kashmir departure missing");
    expect(tourEnquiryText(tour)).toContain("Booking Amount: ₹17,500");
  });
  it("uses Amiya Mishra's confirmed Kashmir booking contact", () => {
    const tour = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    expect(tour?.bookingContact).toEqual({ name: "Amiya Mishra", phone: "63708 99039", phoneHref: "tel:+916370899039", whatsappNumber: "916370899039" });
  });
  it("preserves all 12 itinerary days and 11 supplied night stays", () => {
    const tour = getTourBySlug("kashmir-vaishno-devi-group-tour-february-2027");
    expect(tour?.itinerary?.map((day) => day.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(tour?.itinerary?.map((day) => day.nightStay)).toEqual(["Train", "Delhi", "Katra", "Katra", "Srinagar", "Srinagar", "Srinagar", "Srinagar", "Pahalgam", "Train", "Train", undefined]);
    expect(tour?.itinerary?.[0]?.description).toContain("Rajdhani Express");
    expect(tour?.itinerary?.[2]?.description).toContain("Vande Bharat");
    expect(tour?.itinerary?.[9]?.description).toContain("1 AM");
    expect(tour?.itinerary?.[10]?.description).toContain("10 AM");
    expect(tour?.itinerary?.[10]?.description).toContain("5 PM");
    expect(tour?.itinerary?.[11]?.description).toContain("5 PM");
    expect(tour?.placesCovered).toEqual(["Delhi", "Katra", "Vaishno Devi", "Srinagar", "Gulmarg", "Sonmarg", "Pahalgam", "Aru Valley", "Betaab Valley"]);
  });
  it("removes every completed departure from upcoming cards", () => {
    const completed = fixture.filter((tour) => tour.status === "completed");
    expect(completed).toHaveLength(1);
    expect(getUpcomingTours(completed)).toEqual([]);
    expect(getCompletedTours(completed)).toEqual(completed);
  });
  it("sorts upcoming chronologically and excludes completed", () => {
    expect(getUpcomingTours(fixture).map((t) => t.slug)).toEqual(["early", "feat", "late"]);
    expect(getCompletedTours(fixture).map((t) => t.slug)).toEqual(["done"]);
  });
  it("puts the pinned departure in the first card position", () => {
    const pinned = fixture.map((t) => (t.slug === "late" ? { ...t, pinnedFirst: true } : t));
    expect(getUpcomingTours(pinned).map((t) => t.slug)).toEqual(["late", "early", "feat"]);
  });
  it("prefers featured, else nearest", () => {
    expect(getFeaturedUpcomingTour(fixture)?.slug).toBe("feat");
    expect(getFeaturedUpcomingTour(fixture.filter((t) => !t.featured))?.slug).toBe("early");
    expect(getFeaturedUpcomingTour([])).toBeUndefined();
  });
  it("finds by slug and builds enquiry text", () => {
    expect(getTourBySlug("nope", fixture)).toBeUndefined();
    const early = fixture[1];
    const soldOut = fixture[0];
    if (!early || !soldOut) throw new Error("Missing fixtures");
    expect(tourEnquiryText(early)).toContain("Travel Date: 2 Nov 2026");
    expect(tourEnquiryText(soldOut)).toContain("sold out");
  });
});

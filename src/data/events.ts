export type WeddingEvent = {
  id: "wedding";
  dateLabel: string;
  title: string;
  eyebrow: string;
  particle: "leaf" | "marigold" | "rose";
  venue: string;
  subEvents: { title: string; details: string; location?: string }[];
};
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const events: WeddingEvent[] = [
  {
    id: "wedding",
    dateLabel: "Thursday · 25 February 2027",
    title: "Wedding",
    eyebrow: "Together, begins a beautiful forever",
    particle: "rose",
    venue: "The Romania Palace, Noida",
    subEvents: [
      { title: "Ghudchadi", details: "6:00 PM", location: "At Maharaja Agrasen, Noida" },
      { title: "Chadhat", details: "7:30 PM", location: "Near The Romania Palace, Noida" },
    ],
  },
];
export const venueDetails = [
  { name:"Maharaja Agrasen Bhawan", address:"Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh – 201307",
    mapUrl:map("Maharaja Agrasen Bhawan, Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh 201307"), note:"Ghudchadi" },
  { name:"The Romania Palace Banquet", address:"Ground Floor – Imperium, Sector 121, Noida, Uttar Pradesh – 201316",
    mapUrl:map("The Romania Palace Banquet, Ground Floor-Imperium, Sector 121, Noida, Uttar Pradesh 201316"), note:"Chadhat Wedding" },
];
export const rsvpContacts = ["9811603807","8130286942","8800184598","8527503992"];

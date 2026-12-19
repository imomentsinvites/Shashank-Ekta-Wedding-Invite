export type WeddingEvent = {
  id: "ghudchadi" | "chadhat" | "wedding";
  dateLabel: string; title: string; time: string; eyebrow: string;
  particle: "leaf" | "marigold" | "rose"; venue: string; mapUrl: string;
};
const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const events: WeddingEvent[] = [
 { id:"ghudchadi", dateLabel:"Thursday · 25 February 2027", title:"Ghudchadi", time:"6:00 PM",
   eyebrow:"A beautiful beginning to the celebrations", particle:"marigold",
   venue:"Maharaja Agrasen Bhawan, Noida",
   mapUrl:map("Maharaja Agrasen Bhawan, Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh 201307") },
 { id:"chadhat", dateLabel:"Thursday · 25 February 2027", title:"Chadhat", time:"7:30 PM",
   eyebrow:"The celebrations lead us to forever", particle:"rose",
   venue:"The Romania Palace, Noida",
   mapUrl:map("The Romania Palace Banquet, Ground Floor-Imperium, Sector 121, Noida, Uttar Pradesh 201316") },
 { id:"wedding", dateLabel:"Thursday · 25 February 2027", title:"Wedding", time:"",
   eyebrow:"Together, begins a beautiful forever", particle:"rose",
   venue:"The Romania Palace, Noida",
   mapUrl:map("The Romania Palace Banquet, Ground Floor-Imperium, Sector 121, Noida, Uttar Pradesh 201316") },
];
export const venueDetails = [
 { name:"Maharaja Agrasen Bhawan", address:"Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh – 201307",
   mapUrl:map("Maharaja Agrasen Bhawan, Maharaja Agrasen Samaj, Maharaja Agrasen Marg, Block A6, Sector 33, Noida, Uttar Pradesh 201307"), note:"Ghudchadi · 6:00 PM" },
 { name:"The Romania Palace Banquet", address:"Ground Floor – Imperium, Sector 121, Noida, Uttar Pradesh – 201316",
   mapUrl:map("The Romania Palace Banquet, Ground Floor-Imperium, Sector 121, Noida, Uttar Pradesh 201316"), note:"Chadhat · 7:30 PM · Wedding" },
];
export const rsvpContacts = ["9811603807","8130286942","8800184598","8527503992"];

export const mockPosts = [
  { id: "1", caption: "2BHK Ready Possession — Rajarhat | Bairagi Estates", platform: ["instagram", "facebook"], category: "Ready Possession", thumbnail: "🏢", reach: 84000, likes: 2100, leads: 3, date: "2025-05-27", is_viral: true },
  { id: "2", caption: "New Launch — Newtown Corridor | Full walkthrough", platform: ["youtube"], category: "New Launch", thumbnail: "🌆", reach: 41000, likes: 890, leads: 5, date: "2025-05-25", is_viral: false },
  { id: "3", caption: "Plot vs Flat — Which is better investment in 2025?", platform: ["facebook", "linkedin"], category: "Educational", thumbnail: "🏠", reach: 22000, likes: 540, leads: 2, date: "2025-05-22", is_viral: false },
  { id: "4", caption: "3BHK Luxury Apartment — EM Bypass | Price revealed", platform: ["instagram"], category: "Luxury", thumbnail: "🏙️", reach: 18000, likes: 430, leads: 4, date: "2025-05-20", is_viral: false },
  { id: "5", caption: "Commercial Space Available — Salt Lake Sector V", platform: ["linkedin", "facebook"], category: "Commercial", thumbnail: "🏬", reach: 12000, likes: 210, leads: 1, date: "2025-05-18", is_viral: false },
];

export const mockLeads = [
  { id: "1", name: "Suresh Kumar", phone: "+91 98300 XXXXX", source_post: "2BHK Rajarhat Reel", source_platform: "instagram", stage: "site_visit", budget: "40-50L", property_interest: "2BHK", date: "2025-05-28" },
  { id: "2", name: "Priya Mondal", phone: "+91 70000 XXXXX", source_post: "Newtown Launch Video", source_platform: "youtube", stage: "new_lead", budget: "60-80L", property_interest: "3BHK", date: "2025-05-27" },
  { id: "3", name: "Rahul Das", phone: "+91 90000 XXXXX", source_post: "Plot vs Flat Post", source_platform: "facebook", stage: "token_paid", budget: "30-40L", property_interest: "Plot", date: "2025-05-26" },
  { id: "4", name: "Anamika Nandi", phone: "+91 80000 XXXXX", source_post: "Commercial Reel", source_platform: "linkedin", stage: "registered", budget: "1-2Cr", property_interest: "Commercial", date: "2025-05-24" },
  { id: "5", name: "Debashis Roy", phone: "+91 99000 XXXXX", source_post: "EM Bypass 3BHK", source_platform: "instagram", stage: "new_lead", budget: "70-90L", property_interest: "3BHK", date: "2025-05-23" },
];

export const mockScheduled = [
  { id: "1", caption: "Monsoon Special Offer — 2BHK at ₹42L", platform: "instagram", scheduled_at: "2025-06-03T19:00:00", status: "scheduled" },
  { id: "2", caption: "Site visit highlights — Happy clients", platform: "youtube", scheduled_at: "2025-06-03T20:00:00", status: "scheduled" },
  { id: "3", caption: "Top 5 reasons to invest in Newtown", platform: "facebook", scheduled_at: "2025-06-05T18:00:00", status: "scheduled" },
  { id: "4", caption: "Property investment tips for 2025", platform: "linkedin", scheduled_at: "2025-06-07T17:00:00", status: "scheduled" },
];

export const analyticsData = {
  totalReach: 240000,
  totalLeads: 47,
  siteVisits: 19,
  conversions: 3,
  engagementRate: 4.2,
  followerGrowth: 380,
  weeklyReach: [
    { day: "Mon", reach: 28000 }, { day: "Tue", reach: 42000 }, { day: "Wed", reach: 31000 },
    { day: "Thu", reach: 55000 }, { day: "Fri", reach: 48000 }, { day: "Sat", reach: 22000 }, { day: "Sun", reach: 14000 },
  ],
  platformBreakdown: [
    { platform: "Instagram", reach: 82000, leads: 21, color: "#E1306C" },
    { platform: "YouTube", reach: 60000, leads: 14, color: "#FF0000" },
    { platform: "Facebook", reach: 38000, leads: 9, color: "#1877F2" },
    { platform: "LinkedIn", reach: 18000, leads: 3, color: "#0A66C2" },
  ],
  contentROI: [
    { type: "Property Tour", leads: 9 }, { type: "New Launch", leads: 7 },
    { type: "Educational", leads: 5 }, { type: "Testimonial", leads: 3 }, { type: "Offer", leads: 2 },
  ],
};


import React from 'react';
import { 
  CheckCircle, 
  TrendingDown, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  Award,
  Zap,
  Target,
  BarChart3,
  Users
} from 'lucide-react';

export const COLORS = {
  primary: '#250B40', // Deep Purple
  accent: '#E6DEEE',  // Light Lavender
  white: '#FFFFFF',
  textMuted: '#64748b' 
};

export const LOGOS = {
  header: "https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/header-logo.svg",
  light: "https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/Crown%20Money%20Cropped%20Logo.png",
  favicon: "https://storage.googleapis.com/crown_money/Logo%20%26%20Icon/favicon.png"
};

export const MEDIA_LOGOS = [
  "https://storage.googleapis.com/crown_money/Trust%20Signals/the-west-australian.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/money-magazine.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/Herald%20Sun%20logo.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/News-com-au_logo.svg.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/7%20today%20tonight%20logo.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/The%20Sunday%20Times%20Logo.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/A%20current%20affair%20logo.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/Daily%20Telegraph.png",
  "https://storage.googleapis.com/crown_money/Trust%20Signals/Australian%20Broker.png"
];

export const AWARDS_LOGOS = [
  "https://storage.googleapis.com/crown_money/Awards/2021_Better%20Business%20Awards_SA_Best%20Customer%20Service%20(Individual)_FINALIST.png",
  "https://storage.googleapis.com/crown_money/Awards/2021_Better%20Business%20Awards_SA_Best%20Residential%20Broker_FINALIST.png",
  "https://storage.googleapis.com/crown_money/Awards/2022_ABA_2022-Finalist_Customer%20Service%20of%20the%20Year%20-%20Individual%20(1).png",
  "https://storage.googleapis.com/crown_money/Awards/2023_finalist%20seal_SA_Best%20Boutique%20Independent%20Office%20.png"
];

export const AWARDS_WON = [
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2020_Finsure_Broker%20of%20the%20Year_WINNER.png", year: 2020, label: "Finsure Broker of the Year" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2021_Better%20Business%20Awards_SA_Best%20Independent%20Office%20(5%20brokers%20or%20less)_WINNER.png", year: 2021, label: "Best Independent Office (SA)" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2021_FBAA_Finance%20Broker%20of%20the%20Year_WINNER.jpg", year: 2021, label: "FBAA Finance Broker of the Year" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2022_FBAA%20FINANCE%20BROKER%20OF%20THE%20YEAR%20(SA)_WINNER.png", year: 2022, label: "FBAA Finance Broker of the Year (SA)" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2022_Winner%20seal__SA_Best%20Independent%20Office%20(5%20brokers%20or%20less).png", year: 2022, label: "Best Independent Office (SA)" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2023_Winner%20seal__SA_Best%20Boutique%20Independent%20Office%20.png", year: 2023, label: "Best Boutique Independent Office (SA)" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/2025_Winner_SA_Best%20Boutique%20Non-Franchise%20Office.png", year: 2025, label: "Best Boutique Non-Franchise Office (SA)" },
  { url: "https://storage.googleapis.com/crown_money/Website/About/Awards%20Won/BBA26_Winners_SA_Best%20Customer%20Service%20(Office).png", year: 2026, label: "Best Customer Service — Office (SA)" },
];

export const VIDEO_TESTIMONIALS = [
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/320%2C000_in_4_years_(k)_v1%20(720p).mp4", name: "$320,000 Paid Off in 4 Years" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/chris_battistuzzi_(k)_v1%20(720p).mp4", name: "Chris Battistuzzi" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/copy_of_3_(k)_v1%20(720p).mp4", name: "Crown Money Client" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/copy_of_5_(ok)_v1%20(720p).mp4", name: "Crown Money Client" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/copy_of_7_(k)_v1%20(720p).mp4", name: "Crown Money Client" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/dominic_%26_elisabeth_lobosso_v1%20(720p).mp4", name: "Dominic & Elisabeth Lobosso" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/ella_(ok)_v1%20(720p).mp4", name: "Ella" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/gram_(k)_v1%20(720p).mp4", name: "Gram" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/linda_taylor_-_debt_free_(k)_v1%20(720p)_vocals_only.mp4", name: "Linda Taylor" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/marcus_%26_taryn_burdett_(k)_v1%20(720p).mp4", name: "Marcus & Taryn Burdett" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/mccolley_testimonial_(k)_v1%20(720p)_vocals_only.mp4", name: "McColley Family" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/monaghan_-_debt_free_(k)_v1%20(720p)_vocals_only.mp4", name: "Monaghan Family" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/om_testimonial_01_(k)_v1%20(720p)_vocals_only.mp4", name: "OM Testimonial" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/peter_kerak_%26_karina_kerakova_v1%20(720p).mp4", name: "Peter Kerak & Karina Kerakova" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/ryan_hillman_(k)_v1%20(720p).mp4", name: "Ryan Hillman" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/sheena_(k)_v1%20(720p).mp4", name: "Sheena" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/stephen_%26_lynda_milde_(k)_v1%20(720p).mp4", name: "Stephen & Lynda Milde" },
  { url: "https://storage.googleapis.com/crown_money/Video%20Testimonials/steve_(k)_v1%20(720p).mp4", name: "Steve" },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "See Your Real Numbers",
    description: "Free 60-minute strategy session reveals your exact mortgage-free date (will you own before 65 or work until 70?), how much you've already wasted on interest, and whether your super survives after the mortgage.",
    icon: <Target className="w-8 h-8 text-white" />
  },
  {
    step: 2,
    title: "We Build Your Retirement Protection Plan",
    description: "You make sure everything feels right and comfortable and we get to work restructuring your loan, protecting your super, and creating a realistic timeline to be mortgage-free before 65.",
    icon: <Zap className="w-8 h-8 text-white" />
  },
  {
    step: 3,
    title: "Watch Your Mortgage Die While Your Retirement Stays Protected",
    description: "See thousands vanish from your balance every month (not $200). Coaching + monthly dashboard shows real-time progress toward owning your home and actually being able to STOP WORKING.",
    icon: <BarChart3 className="w-8 h-8 text-white" />
  }
];

export const VALUE_STACK = [
  { 
    title: "COMPLETE LOAN RESTRUCTURE", 
    description: "We break your mortgage into strategic splits with one 'attack loan' that crushes principal fast. Designed specifically for 50+ Australians approaching retirement." 
  },
  { 
    title: "PERSONAL FINANCIAL COACH", 
    description: "Weekly or fortnightly 1-on-1 check-ins. Find money you're wasting + income increase strategies. Life adjustment support (health issues? Need to cut back hours? We adjust the plan)." 
  },
  { 
    title: "WEALTH TRACKING DASHBOARD", 
    description: "Debt countdown + your exact mortgage-free date. Track how much interest you're SAVING. Super protection tracking to ensure retirement savings stay intact." 
  },
  { 
    title: "CROWN COINS DISCOUNT CARD", 
    description: "5-10% off groceries, petrol, insurance, utilities & more. Saves $1,200-$2,400/year on average to accelerate your payoff." 
  },
  { 
    title: "GROUP COACHING & PROPERTY PLANNING", 
    description: "Private Facebook community, monthly newsletter, and regular webinars to keep you on track." 
  }
];

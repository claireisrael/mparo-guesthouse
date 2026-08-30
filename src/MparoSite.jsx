import { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft, ChevronRight, Menu, X, Mail, Phone, MapPin, Check, ChevronDown,
  Send, CalendarCheck, Clock, Heart, Leaf, Award, Users, Tv, Coffee, Music, Trees, Presentation,
  MessageCircle, Home, Car,
} from "lucide-react";

const REAL_PHOTOS = {
  gardenPath: "/images/gardenPath.jpg",
  exteriorDriveway: "/images/exteriorDriveway.jpg",
  gardenWalkway: "/images/gardenWalkway.jpg",
  restaurantInterior: "/images/restaurantInterior.jpg",
  conferenceRoomA: "/images/conferenceRoomA.jpg",
  conferenceRoomB: "/images/conferenceRoomB.jpg",
  roomBuildingExterior: "/images/roomBuildingExterior.jpg",
  bedroomInterior: "/images/bedroomInterior.jpg",
  gardenCactus: "/images/gardenCactus.jpg",
  gardenLawn: "/images/gardenLawn.jpg",
  roomCozy: "/images/roomCozy.jpg",
  restaurantFood: "/images/restaurantFood.jpg",
  barBottles: "/images/barBottles.jpg",
  englishBreakfast: "/images/englishBreakfast.jpg",
  projectorScreen: "/images/projectorScreen.jpg",
  gardenCactusPath: "/images/gardenCactusPath.jpg",
  propertyExterior: "/images/propertyExterior.jpg",
  staffGrace: "/images/staffGrace.jpg",
  apartmentExterior: "/images/appartments.jpg",
  apartmentRow: "/images/appartments2.jpg",
  apartmentPorch: "/images/appartments3.jpg",
  transportVan: "/images/transport.jpeg",
  guestDrive: "/images/guestdrive.jpeg",
  guestSeats: "/images/guestdrive2.jpeg",
};




/* ============================== THEME ============================== */

const COLORS = {
  maroon: "#6E2A2A", maroonDark: "#4A1C1C", ink: "#2B211C", gold: "#B08D3E",
  goldLight: "#D8BE85", cream: "#F7F1E7", cream2: "#F1E8D8", sage: "#6B7A56",
  white: "#FFFFFF", line: "#E3D8C4",
};

const NAV_LINKS = [
  { label: "Home", key: "home" },
  { label: "Services", key: "services" },
  { label: "Gallery", key: "gallery" },
  { label: "About Us", key: "about" },
  { label: "Contact Us", key: "contact" },
];

function grad(from, to, angle = 145) {
  return `linear-gradient(${angle}deg, ${from}, ${to})`;
}

// Returns a background-image style: real photo if item.photo is set, otherwise the brand gradient fallback.
function bgStyle(item, angle = 145) {
  if (item.photo) {
    return {
      backgroundImage: `url(${item.photo})`,
      backgroundSize: item.fit || "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundColor: item.fit === "contain" ? COLORS.cream : undefined,
    };
  }
  return { backgroundImage: grad(item.from, item.to, angle) };
}

/* ============================== DATA ============================== */

const HERO_SLIDES = [
  { photo: REAL_PHOTOS.exteriorDriveway },
  { photo: REAL_PHOTOS.apartmentExterior },
  { photo: REAL_PHOTOS.transportVan },
  { photo: REAL_PHOTOS.propertyExterior },
  { photo: REAL_PHOTOS.gardenLawn },
  { photo: REAL_PHOTOS.gardenCactusPath },
  { photo: REAL_PHOTOS.gardenPath },
  { photo: REAL_PHOTOS.roomBuildingExterior },
];

const SERVICES_HERO_SLIDES = [
  { photo: REAL_PHOTOS.bedroomInterior },
  { photo: REAL_PHOTOS.apartmentRow },
  { photo: REAL_PHOTOS.transportVan },
  { photo: REAL_PHOTOS.restaurantInterior },
  { photo: REAL_PHOTOS.conferenceRoomA },
  { photo: REAL_PHOTOS.gardenPath },
];

const GALLERY_HERO_SLIDES = [
  { photo: REAL_PHOTOS.gardenWalkway },
  { photo: REAL_PHOTOS.apartmentPorch },
  { photo: REAL_PHOTOS.transportVan },
  { photo: REAL_PHOTOS.gardenCactus },
  { photo: REAL_PHOTOS.roomBuildingExterior },
];

const ABOUT_HERO_SLIDES = [
  { photo: REAL_PHOTOS.exteriorDriveway },
  { photo: REAL_PHOTOS.conferenceRoomB },
  { photo: REAL_PHOTOS.gardenLawn },
];

const CONTACT_HERO_SLIDES = [
  { photo: REAL_PHOTOS.gardenLawn },
  { photo: REAL_PHOTOS.restaurantInterior },
  { photo: REAL_PHOTOS.gardenPath },
];

const SERVICES = [
  {
    id: "01", slug: "guest-rooms", name: "Guest Rooms", icon: Tv,
    tagline: "Spacious, cosy accommodation built for real rest",
    blurb: "DSTV, work desk, shower/bath and breakfast included in every stay.",
    description: "Our guest rooms pair spacious layouts with the comforts that matter most after a long day on the road or a busy meeting schedule. Every room is cleaned and prepared to the same standard, whether you're staying one night or a full week.",
    features: ["DSTV enabled TV set", "Dedicated work desk", "Private shower/bath", "Breakfast included", "Spacious, cosy layout", "Garden-facing options available"],
    images: [{ photo: REAL_PHOTOS.roomCozy }, { photo: REAL_PHOTOS.bedroomInterior }, { photo: REAL_PHOTOS.roomBuildingExterior }],
    cta: "Check room availability",
  },
  {
    id: "02", slug: "apartments", name: "Apartments", icon: Home,
    tagline: "Self-contained, double-roomed living with room to settle in",
    blurb: "Two rooms, private facilities and the independence of your own space.",
    description: "Our apartments are self-contained and double-roomed — a quieter, more independent stay for families, colleagues travelling together, or guests who want extra room to spread out. Each apartment is prepared to the same Mparo standard, with the privacy of your own entrance and the hotel's restaurant, bar and gardens just outside the door.",
    features: ["Self-contained apartment", "Double-roomed layout", "Private shower/bath", "Your own entrance and porch", "Ideal for families or longer stays", "Restaurant, bar and gardens on site"],
    images: [{ photo: REAL_PHOTOS.apartmentExterior }, { photo: REAL_PHOTOS.apartmentRow }, { photo: REAL_PHOTOS.apartmentPorch }],
    cta: "Check apartment availability",
  },
  {
    id: "03", slug: "restaurant", name: "Restaurant", icon: Coffee,
    tagline: "The best of Ugandan cuisine, served with care",
    blurb: "Ugandan local dishes, English breakfasts and lunchtime buffets.",
    description: "Our restaurant caters to all appetites, with a menu built around the best of Ugandan local dishes alongside a lavish English breakfast and generous lunchtime buffets. Private group dining can be arranged for larger parties.",
    features: ["Ugandan local dishes", "Lavish English breakfast", "Lunchtime buffets", "Freshly prepared meals daily", "Group and private dining available", "Vegetarian options on request"],
    images: [{ photo: REAL_PHOTOS.restaurantFood }, { photo: REAL_PHOTOS.restaurantInterior }],
    cta: "Reserve a table",
  },
  {
    id: "04", slug: "bar", name: "Bar", icon: Music,
    tagline: "A spacious lounge for good company and good grilling",
    blurb: "A fully stocked lounge, sports entertainment and BBQ grill.",
    description: "Treat yourself to the best enjoyments in our bar, fully stocked with a variety of beverages and soft drinks. Settle into the spacious lounge for sports entertainment, or step out to our BBQ and grill for delicious muchomo.",
    features: ["Fully stocked bar", "Wide range of soft drinks", "Sports entertainment on screen", "Spacious lounge seating", "BBQ and grill (muchomo)", "VIP table reservations on request"],
    images: [{ photo: REAL_PHOTOS.barBottles }],
    cta: "Reserve a table",
  },
  {
    id: "05", slug: "conference-facilities", name: "Conference Facilities", icon: Presentation,
    tagline: "A modern space for meetings, seminars and workshops",
    blurb: "Seats up to 150 guests, with projector, mics and PA system.",
    description: "For formal events, come and utilise our modern conference room, sitting up to 150 guests and equipped with flip charts, a projector, microphones and a full PA system — suitable for all business meetings and conference needs.",
    features: ["Seats up to 150 guests", "Projector and screen", "Flip charts provided", "Microphones and PA system", "Flexible seating layouts", "Catering add-ons available"],
    images: [{ photo: REAL_PHOTOS.conferenceRoomA }, { photo: REAL_PHOTOS.conferenceRoomB }],
    cta: "Request a quote",
  },
  {
    id: "06", slug: "gardens-events", name: "Gardens & Events", icon: Trees,
    tagline: "Tranquil grounds for weddings and celebrations",
    blurb: "Weddings, kwanjulas, baby showers and private parties outdoors.",
    description: "Take a walk in our tranquil gardens, becoming one with nature while enjoying the cleanest air and most beautiful scenery the countryside has to offer. We host a great range of events from wedding meetings and receptions, to introductions and kwanjulas, baby showers, photoshoots, end-of-year celebrations, company retreats and private parties.",
    features: ["Wedding meetings & receptions", "Introductions / kwanjula", "Baby showers", "Photoshoots", "Company retreats", "Private parties & celebrations"],
    images: [{ photo: REAL_PHOTOS.gardenPath }, { photo: REAL_PHOTOS.gardenWalkway }, { photo: REAL_PHOTOS.gardenLawn }],
    cta: "Enquire about your event",
  },
  {
    id: "07", slug: "transportation", name: "Transportation", icon: Car,
    tagline: "Travel in comfort — the city, the countryside or the airport",
    blurb: "Airport transfers, city tours and journeys beyond Hoima, arranged around your stay.",
    description: "Let Mparo take you where you need to go. Our transportation service is arranged for guests who want a reliable, comfortable ride — an airport transfer, a tour around the city, or a journey further afield. Share your destination and timing, and we will collect you from the hotel and return you at your ease.",
    features: ["Airport pick-ups and drop-offs", "Tours around the city", "Trips outside the city", "Comfortable guest van", "Flexible timings around your stay", "Booked through the hotel"],
    images: [{ photo: REAL_PHOTOS.transportVan }, { photo: REAL_PHOTOS.guestDrive }, { photo: REAL_PHOTOS.guestSeats }],
    cta: "Request a transfer",
  },
];

const BOOKING_SERVICE_NAMES = SERVICES.map((s) => s.name);

function goToBooking(navigate, service = "") {
  navigate("contact", "booking-form", { tab: "booking", service });
}

const GALLERY_TEASER = [
  { label: "Guest room", photo: REAL_PHOTOS.bedroomInterior },
  { label: "Apartment", photo: REAL_PHOTOS.apartmentExterior },
  { label: "Conference hall", photo: REAL_PHOTOS.conferenceRoomA },
  { label: "Gardens", photo: REAL_PHOTOS.gardenPath },
  { label: "Bar & lounge", photo: REAL_PHOTOS.barBottles },
  { label: "Restaurant", photo: REAL_PHOTOS.restaurantInterior },
  { label: "Transportation", photo: REAL_PHOTOS.transportVan },
];

const CATEGORIES = ["All", "Rooms", "Apartments", "Restaurant", "Bar", "Conference", "Gardens", "Transportation"];

const PHOTOS = [
  { label: "Deluxe guest room", category: "Rooms", photo: REAL_PHOTOS.bedroomInterior },
  { label: "Cosy room styling", category: "Rooms", photo: REAL_PHOTOS.roomCozy },
  { label: "Guest room building", category: "Rooms", photo: REAL_PHOTOS.roomBuildingExterior },
  { label: "Self-contained apartment", category: "Apartments", photo: REAL_PHOTOS.apartmentExterior },
  { label: "Apartment row & porches", category: "Apartments", photo: REAL_PHOTOS.apartmentRow },
  { label: "Apartment porch & entrance", category: "Apartments", photo: REAL_PHOTOS.apartmentPorch },
  { label: "Restaurant dining hall", category: "Restaurant", photo: REAL_PHOTOS.restaurantInterior },
  { label: "Chef's special dish", category: "Restaurant", photo: REAL_PHOTOS.restaurantFood },
  { label: "English breakfast", category: "Restaurant", photo: REAL_PHOTOS.englishBreakfast },
  { label: "Bar & lounge", category: "Bar", photo: REAL_PHOTOS.barBottles },
  { label: "Conference hall, full setup", category: "Conference", photo: REAL_PHOTOS.conferenceRoomA },
  { label: "Conference seating for 150", category: "Conference", photo: REAL_PHOTOS.conferenceRoomB },
  { label: "Projector & PA system", category: "Conference", photo: REAL_PHOTOS.projectorScreen, fit: "contain" },
  { label: "Landscaped gardens", category: "Gardens", photo: REAL_PHOTOS.gardenWalkway },
  { label: "Manicured garden hedges", category: "Gardens", photo: REAL_PHOTOS.gardenCactus },
  { label: "Garden pathway", category: "Gardens", photo: REAL_PHOTOS.gardenPath },
  { label: "Lawns & mango trees", category: "Gardens", photo: REAL_PHOTOS.gardenLawn },
  { label: "Main entrance & driveway", category: "Gardens", photo: REAL_PHOTOS.exteriorDriveway },
  { label: "Guest transport van", category: "Transportation", photo: REAL_PHOTOS.transportVan },
  { label: "Inside the guest van", category: "Transportation", photo: REAL_PHOTOS.guestDrive },
  { label: "Passenger seating", category: "Transportation", photo: REAL_PHOTOS.guestSeats },
];

const VALUES = [
  { icon: Heart, title: "Gracious Hospitality", text: "Every guest is welcomed like family — it's the standard our staff hold themselves to every day." },
  { icon: Award, title: "Highest Standards", text: "From room upkeep to plate presentation, we hold every detail to the same high bar." },
  { icon: Leaf, title: "Tranquil Surroundings", text: "Our gardens and grounds are kept as a genuine retreat from the pace of everyday life." },
  { icon: Users, title: "A Home for Every Occasion", text: "Business trip, wedding, or a quiet weekend away — Mparo adapts to what you need." },
];

const TEAM = [
  { name: "Claire Namagala", role: "General Manager", bio: "Oversees every part of the guest experience, from first enquiry to check-out.", email: "mparoguestapartments@gmail.com", phone: "+256772405084", photo: REAL_PHOTOS.staffGrace },
  { name: "Staff Member", role: "Front Office Manager", bio: "Runs reception and reservations — usually the first friendly face you meet.", email: "mparoguestapartments@gmail.com", phone: "+256706166012", from: "#B08D3E", to: "#5C4620" },
];

const STEPS = [
  { icon: Send, title: "Submit your request", text: "Fill in the booking or inquiry form with your dates and details." },
  { icon: Clock, title: "We confirm availability", text: "Our team checks availability and gets back to you by phone, SMS or email — usually within a few hours." },
  { icon: CalendarCheck, title: "Pay on arrival", text: "No online payment needed. Settle by cash or mobile money when you arrive." },
];

const FAQS = [
  { q: "Do I need to pay online to secure my booking?", a: "No. Mparo does not require online payment. Once your booking is confirmed, payment is made on arrival by cash or mobile money." },
  { q: "How far in advance should I book the conference room or gardens?", a: "For weddings, kwanjulas and conference events, we recommend booking at least 2–3 weeks ahead, especially during weekends and holiday seasons, to guarantee your preferred date." },
  { q: "Can I request a custom quote for a wedding or company retreat?", a: "Yes — use the Inquiry form and tell us about your event (guest count, date, and any special requirements) and our events team will get back to you with a tailored quote." },
  { q: "Is breakfast included with a room booking?", a: "Yes, breakfast is included with every guest room stay." },
  { q: "What's the difference between a guest room and an apartment?", a: "Guest rooms are our classic hotel stay — spacious, cosy and with breakfast included. Apartments are self-contained and double-roomed, with your own entrance and more independent living space for families, colleagues or longer stays." },
  { q: "Can you arrange airport or city transport?", a: "Yes. We can arrange comfortable transfers to the airport, tours around the city, and journeys outside Hoima. Use the booking form, choose Transportation, and tell us your destination and time." },
];

/* ============================== GLOBAL STYLE ============================== */

function GlobalStyle() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&display=swap');
      .mparo-root { font-family: 'Work Sans', sans-serif; color: ${COLORS.ink}; background: ${COLORS.cream}; }
      .mparo-root a, .mparo-root button { text-decoration: none; color: inherit; font-family: 'Work Sans', sans-serif; }
      .mparo-root * { box-sizing: border-box; }
      .mparo-root h1, .mparo-root h2, .mparo-root h3, .mparo-root .display { font-family: 'Fraunces', serif; color: ${COLORS.maroonDark}; letter-spacing: -0.01em; }
      @keyframes kenburns { 0% { transform: scale(1.05) translate(0,0); } 100% { transform: scale(1.18) translate(-1%,-1%); } }
      @keyframes scrollBarGrow { from { transform: scaleX(0); } }
      .mparo-spotlight { --spot-x: 50%; --spot-y: 40%; }
      .mparo-spotlight-glow {
        position: absolute; inset: 0; pointer-events: none; z-index: 1; opacity: 0; transition: opacity .4s ease;
        background: radial-gradient(circle 320px at var(--spot-x) var(--spot-y), rgba(255,255,255,0.16), transparent 70%);
      }
      .mparo-spotlight:hover .mparo-spotlight-glow { opacity: 1; }
      .mparo-photo-zoom { overflow: hidden; }
      .mparo-zoom-img { transition: transform .6s cubic-bezier(.22,.9,.32,1); }
      .mparo-photo-zoom:hover .mparo-zoom-img { transform: scale(1.09); }
      .mparo-btn-primary:hover { background: ${COLORS.goldLight} !important; }
      .mparo-btn-outline:hover { background: rgba(255,255,255,0.14) !important; }
      .mparo-nav-cta:hover { background: ${COLORS.maroonDark} !important; }
      .mparo-header { background: ${COLORS.white}; }
      .mparo-header.is-scrolled { box-shadow: 0 10px 28px rgba(43,33,28,0.08); }
      .mparo-header-inner { display: flex; align-items: center; justify-content: space-between; width: 100%; max-width: none; margin: 0; padding: 18px clamp(20px, 4vw, 56px); transition: padding .25s ease; }
      .mparo-header.is-scrolled .mparo-header-inner { padding-top: 12px; padding-bottom: 12px; }
      .mparo-logo { font-weight: 600; font-size: 28px; color: ${COLORS.maroon}; background: none; border: none; cursor: pointer; text-align: left; letter-spacing: 0.04em; line-height: 1; }
      .mparo-nav-link { position: relative; cursor: pointer; padding: 8px 2px 10px; font-size: 14.5px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ${COLORS.ink}; background: none; border: none; }
      .mparo-nav-link:hover { color: ${COLORS.maroon} !important; }
      .mparo-nav-link.mparo-active { color: ${COLORS.maroon}; }
      .mparo-nav-link::after {
        content: ""; position: absolute; left: 0; bottom: 4px; height: 1.5px; width: 0;
        background: linear-gradient(90deg, ${COLORS.gold}, ${COLORS.maroon});
        transition: width .3s cubic-bezier(.22,1,.36,1);
      }
      .mparo-nav-link:hover::after, .mparo-nav-link.mparo-active::after { width: 100%; }
      .mparo-desktop-nav { display: none; align-items: center; gap: 36px; }
      .mparo-mobile-toggle {
        width: 42px; height: 42px; display: inline-flex; align-items: center; justify-content: center;
        border: 1px solid ${COLORS.line} !important; border-radius: 2px; background: ${COLORS.cream} !important; cursor: pointer; padding: 0;
      }
      .mparo-header.is-menu-open .mparo-mobile-toggle { background: ${COLORS.maroon} !important; border-color: ${COLORS.maroon} !important; }
      .mparo-nav-backdrop { display: none; }
      .mparo-mobile-panel { display: none; }
      @keyframes caretBlink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
      .mparo-caret { display: inline-block; animation: caretBlink 0.9s steps(1) infinite; margin-left: 1px; color: ${COLORS.gold}; }
      .mparo-service-card:hover { background: ${COLORS.cream} !important; }
      .mparo-slider-wrap:hover .mparo-slider-arrow { opacity: 1 !important; }
      .mparo-slider-arrow { opacity: 0; transition: opacity .18s ease; cursor: pointer; }
      .mparo-gallery-item, .mparo-photo-tile { transition: transform .25s ease; cursor: pointer; }
      .mparo-gallery-item:hover, .mparo-photo-tile:hover { transform: scale(1.02); }
      .mparo-tab:hover, .mparo-filter-btn:hover { border-color: ${COLORS.gold} !important; }
      .mparo-value-card { transition: transform .25s ease, border-color .25s ease; }
      .mparo-value-card:hover { transform: translateY(-5px); border-color: ${COLORS.gold} !important; }
      .mparo-value-card:hover .mparo-value-topbar { width: 100% !important; }
      .mparo-value-card:hover .mparo-icon-badge { background: ${COLORS.gold} !important; transform: scale(1.08) rotate(-4deg); }
      .mparo-value-card:hover .mparo-icon-badge svg { stroke: ${COLORS.white} !important; }
      .mparo-step-item:hover .mparo-icon-badge { background: ${COLORS.gold} !important; transform: scale(1.08); }
      .mparo-step-item:hover .mparo-icon-badge svg { stroke: ${COLORS.white} !important; }
      .mparo-team-card { transition: transform .3s ease, border-color .3s ease; }
      .mparo-team-card:hover { transform: translateY(-8px); border-color: ${COLORS.gold} !important; }
      .mparo-team-card:hover .mparo-team-overlay { opacity: 1 !important; }
      .mparo-team-card:hover .mparo-team-photo-img { transform: scale(1.08) !important; }
      .mparo-team-icon { transition: background .15s ease, transform .15s ease; }
      .mparo-team-icon:hover { background: ${COLORS.gold} !important; transform: translateY(-2px); }
      .mparo-faq-q:hover { color: ${COLORS.maroon} !important; }
      input:focus, select:focus, textarea:focus { outline: none; border-bottom-color: ${COLORS.gold} !important; }
      @media (min-width: 900px) {
        .mparo-desktop-nav { display: flex !important; }
        .mparo-mobile-toggle { display: none !important; }
        .mparo-mobile-panel, .mparo-nav-backdrop { display: none !important; }
      }
      @media (min-width: 900px) and (max-width: 1199px) {
        .mparo-desktop-nav { gap: 22px; }
        .mparo-nav-link { font-size: 13px; letter-spacing: 0.08em; }
      }
      @media (max-width: 899px) {
        .mparo-nav-backdrop {
          display: block; position: fixed; inset: 0; background: rgba(43,33,28,0.38); z-index: 75;
          opacity: 0; pointer-events: none; transition: opacity .28s ease;
        }
        .mparo-nav-backdrop.is-open { opacity: 1; pointer-events: auto; }
        .mparo-mobile-panel {
          display: block; max-height: 0; overflow: hidden; opacity: 0;
          background: ${COLORS.cream}; border-top: 1px solid ${COLORS.line};
          transition: max-height .4s cubic-bezier(.22,1,.36,1), opacity .28s ease;
        }
        .mparo-header.is-menu-open .mparo-mobile-panel {
          max-height: min(640px, calc(100dvh - 72px)); opacity: 1;
        }
        .mparo-mobile-link {
          width: 100%; display: flex; align-items: baseline; gap: 14px;
          padding: 15px 0; background: none; border: none; border-bottom: 1px solid ${COLORS.line};
          text-align: left; cursor: pointer; color: ${COLORS.maroonDark} !important;
        }
        .mparo-mobile-link.is-active { color: ${COLORS.maroon} !important; }
        .mparo-mobile-index { font-family: 'Work Sans', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.14em; color: ${COLORS.gold}; min-width: 22px; }
        .mparo-mobile-label { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; }
        .mparo-header.is-menu-open .mparo-mobile-panel { overflow-y: auto; }
        .mparo-mobile-cta { width: 100%; margin-top: 8px; }
        .mparo-mobile-contacts { display: flex; flex-wrap: wrap; gap: 10px 18px; margin-top: 18px; }
        .mparo-mobile-contacts a { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: ${COLORS.ink}; }
      }
      @media (max-width: 899px) {
        .mparo-about-grid, .mparo-contact-grid, .mparo-footer-grid, .mparo-form-row,
        .mparo-svc-grid, .mparo-steps-grid, .mparo-quick-grid { grid-template-columns: 1fr !important; }
        .mparo-service-grid { grid-template-columns: 1fr 1fr !important; }
        .mparo-values-grid { grid-template-columns: 1fr 1fr !important; }
        .mparo-values-grid > div { margin-top: 0 !important; }
        .mparo-collage-v2 { max-width: 380px; margin: 0 auto; }
        .mparo-collage-badge { width: 72px !important; height: 72px !important; }
        .mparo-hero-badge { left: 50% !important; transform: translateX(-50%) !important; bottom: -14px !important; }
        .mparo-team-grid { grid-template-columns: 1fr 1fr !important; }
        .mparo-team-card { margin-top: 0 !important; }
        .mparo-gallery-grid { grid-template-columns: 1fr 1fr !important; grid-template-rows: repeat(4, 130px) !important; }
        .mparo-photo-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .mparo-steps-line { display: none !important; }
      }
      @media (max-width: 520px) {
        .mparo-gallery-grid { grid-template-columns: 1fr !important; grid-template-rows: repeat(7, 150px) !important; }
        .mparo-values-grid, .mparo-photo-grid, .mparo-team-grid, .mparo-service-grid { grid-template-columns: 1fr !important; }
      }
      @media (max-width: 640px) {
        .mparo-hero-home { min-height: 440px !important; }
        .mparo-hero-page { padding: 56px 0 46px !important; }
        .mparo-fade-divider { height: 60px !important; }
        .mparo-splithero { min-height: auto !important; padding: 48px 0 40px !important; }
        .mparo-splithero-grid { grid-template-columns: 1fr !important; }
        .mparo-splithero-grid > div:nth-child(2) { order: -1; max-width: 260px; margin: 0 auto 8px; }
        .mparo-steps-grid, .mparo-svc-grid { gap: 32px !important; }
        .mparo-header-inner { padding-left: 16px; padding-right: 16px; }
        .mparo-logo { font-size: 20px; }
        .mparo-mobile-label { font-size: 22px; }
        .mparo-mobile-panel-inner { padding: 8px 16px 22px !important; }
      }
      @media (max-width: 420px) {
        .mparo-hero-home { min-height: 400px !important; }
        .mparo-logo-tagline { font-size: 8px !important; letter-spacing: 0.1em !important; }
      }
      @keyframes waPulse { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.55); } 70% { box-shadow: 0 0 0 16px rgba(37,211,102,0); } 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); } }
      @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
      @keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .mparo-marquee-track { animation-name: marqueeScroll; animation-timing-function: linear; animation-iteration-count: infinite; }
      .mparo-marquee:hover .mparo-marquee-track { animation-play-state: paused; }
      .mparo-header { transition: border-color .3s ease; }
      .mparo-btn-primary, .mparo-btn-outline, .mparo-nav-cta, .mparo-cta-btn {
        transition: background .28s ease, color .28s ease, transform .22s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease, letter-spacing .2s ease, border-color .25s ease;
        will-change: transform;
      }
      [data-variant="maroon"]:hover {
        background: ${COLORS.gold} !important;
        color: ${COLORS.white} !important;
        transform: translateY(-3px);
        letter-spacing: 0.015em;
      }
      [data-variant="gold"]:hover {
        background: ${COLORS.maroonDark} !important;
        color: ${COLORS.white} !important;
        transform: translateY(-3px);
        letter-spacing: 0.015em;
      }
      .mparo-btn-outline:hover {
        transform: translateY(-3px);
        background: ${COLORS.gold} !important;
        color: ${COLORS.white} !important;
        border-color: ${COLORS.gold} !important;
      }
      .mparo-nav-cta:hover { background: ${COLORS.gold} !important; color: ${COLORS.white} !important; transform: translateY(-2px); }
      .mparo-btn-primary:hover, .mparo-cta-btn:hover, .mparo-nav-cta:hover, .mparo-btn-outline:hover { color: ${COLORS.white} !important; }
      .mparo-btn-primary:active, .mparo-cta-btn:active, .mparo-nav-cta:active, .mparo-btn-outline:active { transform: translateY(0) scale(0.96) !important; }
      .mparo-tab, .mparo-filter-btn { transition: border-color .18s ease, background .18s ease, color .18s ease, transform .18s ease; }
      .mparo-tab:hover, .mparo-filter-btn:hover { transform: translateY(-2px); }
      .mparo-tab:hover:not(.mparo-active), .mparo-filter-btn:hover:not(.mparo-active) { border-color: ${COLORS.gold} !important; color: ${COLORS.maroon} !important; }
      .mparo-tab.mparo-active:hover, .mparo-filter-btn.mparo-active:hover { background: ${COLORS.maroonDark} !important; }
      .mparo-arrow-link { display: inline-flex; align-items: center; gap: 5px; transition: gap .25s ease, color .18s ease; }
      .mparo-arrow-link:hover { gap: 9px; }
      .mparo-arrow-link .mparo-arrow-glyph { transition: transform .25s ease; display: inline-block; }
      .mparo-arrow-link:hover .mparo-arrow-glyph { transform: translateX(3px); }
      .mparo-quick-card { transition: transform .25s ease, background .25s ease, border-color .25s ease; border: 1px solid transparent; }
      .mparo-quick-card:hover { transform: translateY(-4px); background: ${COLORS.white} !important; border-color: ${COLORS.gold} !important; }
      .mparo-service-card-v2 { transition: transform .35s cubic-bezier(.22,1,.36,1), border-color .3s ease; }
      .mparo-service-card-v2:hover { transform: translateY(-8px); border-color: ${COLORS.gold} !important; }
      .mparo-service-card-v2:hover .mparo-svc-scrim { background: linear-gradient(0deg, rgba(20,10,10,0.94) 0%, rgba(20,10,10,0.72) 40%, rgba(20,10,10,0.15) 70%, transparent 88%) !important; }
      .mparo-service-card-v2:hover .mparo-svc-blurb { max-height: 70px !important; opacity: 1 !important; margin-bottom: 12px !important; }
      .mparo-quick-card:hover .mparo-quick-icon { transform: scale(1.1) rotate(-6deg); }
      .mparo-hero-chip { transition: transform .2s ease, border-color .2s ease, color .2s ease; }
      .mparo-hero-chip:hover { transform: translateY(-2px); border-color: ${COLORS.gold} !important; color: ${COLORS.maroon} !important; }
      .mparo-hero-badge { animation: floatY 4.5s ease-in-out infinite; }
      .mparo-svc-carousel { position: relative; }
      .mparo-svc-carousel-viewport { overflow: hidden; }
      .mparo-svc-carousel-track { display: flex; will-change: transform; }
      .mparo-svc-carousel-arrow {
        position: absolute; top: 46%; transform: translateY(-50%); z-index: 3;
        width: 46px; height: 46px; border-radius: 50%; cursor: pointer;
        border: 1px solid ${COLORS.line}; background: ${COLORS.white};
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 8px 22px rgba(43,33,28,0.12);
        transition: background .2s ease, border-color .2s ease, transform .2s ease;
      }
      .mparo-svc-carousel-arrow:hover { background: ${COLORS.maroon} !important; border-color: ${COLORS.maroon} !important; }
      .mparo-svc-carousel-arrow:hover svg { stroke: ${COLORS.white}; }
      .mparo-svc-carousel-arrow.prev { left: 10px; }
      .mparo-svc-carousel-arrow.next { right: 10px; }
      .mparo-svc-carousel-dots { display: flex; justify-content: center; gap: 8px; margin-top: 26px; }
      .mparo-svc-carousel-dot {
        width: 8px; height: 8px; border-radius: 50%; border: none; padding: 0; cursor: pointer;
        background: ${COLORS.line}; transition: width .25s ease, background .25s ease;
      }
      .mparo-svc-carousel-dot.is-active { width: 26px; border-radius: 8px; background: ${COLORS.gold}; }
      @media (max-width: 899px) {
        .mparo-svc-carousel-arrow.prev { left: 0; }
        .mparo-svc-carousel-arrow.next { right: 0; }
        .mparo-svc-carousel .mparo-service-card-v2 { height: 400px !important; }
      }
      @media (max-width: 639px) {
        .mparo-svc-carousel .mparo-service-card-v2 { height: 420px !important; }
      }
      #booking-form { scroll-margin-top: 110px; }
      #booking-form:focus { outline: none; }
      @keyframes prefillPulse {
        0%, 100% { border-bottom-color: ${COLORS.line}; }
        35% { border-bottom-color: ${COLORS.gold}; }
      }
      .mparo-prefill-pulse { animation: prefillPulse 1.6s ease; }
    `}} />
  );
}

/* ============================== ANIMATION HELPERS ============================== */

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold, rootMargin: "0px 0px -40px 0px" });
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, distance = 46, x = 0, style, as = "div" }) {
  const [ref, visible] = useReveal();
  const Tag = as;
  const translate = x !== 0 ? `translateX(${x}px)` : `translateY(${distance}px)`;
  return (
    <Tag
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0)" : translate,
        transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .85s cubic-bezier(.22,1.12,.36,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

function FadeUp({ children, delay = 0, distance = 26, style }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(t);
  }, []);
  return (
    <div style={{
      opacity: mounted ? 1 : 0,
      transform: mounted ? "translateY(0)" : `translateY(${distance}px)`,
      transition: `opacity .7s ease ${delay}ms, transform .8s cubic-bezier(.22,1.1,.36,1) ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

// Types out each phrase letter by letter, pauses, deletes it, then moves to the next — looping forever.
function TypewriterText({ phrases, typingSpeed = 55, deletingSpeed = 28, pause = 1500, style, className }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    }
    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, phrases, typingSpeed, deletingSpeed, pause]);

  return (
    <span className={className} style={style}>
      {phrases[index].substring(0, subIndex)}
      <span className="mparo-caret">|</span>
    </span>
  );
}

// Splits text into words and slides each one in and settles, one after another.
function WordsIn({ text, delay = 0, stagger = 60, as: Tag = "span", style }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(t);
  }, []);
  const words = text.split(" ");
  return (
    <Tag style={{ display: "block", ...style }}>
      {words.map((w, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <span style={{
            display: "inline-block",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(28px)",
            transition: `opacity .7s ease ${delay + i * stagger}ms, transform .75s cubic-bezier(.22,1.15,.36,1) ${delay + i * stagger}ms`,
          }}>
            {w}{i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

// Same word-by-word slide-and-settle effect as WordsIn, but triggers when scrolled into view
// (for headings further down the page) instead of on mount.
function AnimatedHeading({ text, as: Tag = "h2", stagger = 55, style }) {
  const [ref, visible] = useReveal(0.4);
  const words = text.split(" ");
  return (
    <Tag ref={ref} style={style}>
      {words.map((w, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <span style={{
            display: "inline-block",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: `opacity .6s ease ${i * stagger}ms, transform .65s cubic-bezier(.22,1.15,.36,1) ${i * stagger}ms`,
          }}>
            {w}{i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

// Continuous, seamless scrolling ticker. Content is duplicated so the loop
// never visibly resets, and the whole strip pauses on hover for readability.
function Marquee({ items, background = COLORS.gold, color = COLORS.white, speed = 32 }) {
  return (
    <div className="mparo-marquee" style={{ background, overflow: "hidden", padding: "18px 0" }}>
      <div className="mparo-marquee-track" style={{ display: "flex", width: "max-content", animationDuration: `${speed}s` }}>
        {[0, 1].map((copy) => (
          <div key={copy} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            {items.map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center" }}>
                <span className="display" style={{
                  fontSize: 22, fontWeight: 600, color, letterSpacing: "0.02em",
                  padding: "0 28px", whiteSpace: "nowrap",
                }}>{item}</span>
                <span style={{ color, opacity: 0.55, fontSize: 15 }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Counter({ value, suffix = "", duration = 1500, style }) {
  const [ref, visible] = useReveal(0.5);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let raf; let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, duration]);
  return <span ref={ref} style={style}>{display}{suffix}</span>;
}

function PageTransition({ pageKey, children }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(false);
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    return () => cancelAnimationFrame(t);
  }, [pageKey]);
  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(10px)",
      transition: "opacity .45s ease, transform .45s ease",
    }}>
      {children}
    </div>
  );
}

/* ============================== SHARED PIECES ============================== */

function Header({ page, navigate, menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 900) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [setMenuOpen]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  return (
    <>
      <div className={`mparo-nav-backdrop${menuOpen ? " is-open" : ""}`} onClick={() => setMenuOpen(false)} />
      <header className={`mparo-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`} style={{
        position: "sticky", top: 0, zIndex: 80, background: COLORS.white,
        borderBottom: `1px solid ${COLORS.line}`,
      }}>
        <div className="mparo-header-inner">
          <button onClick={() => navigate("home")} className="display mparo-logo">
            MPARO
            <TypewriterText
              phrases={["Guest Apartment Hotel", "In the Heart of Hoima", "Home of Excellence"]}
              style={{ display: "block", fontFamily: "'Work Sans', sans-serif", fontWeight: 500, fontSize: 10.5, letterSpacing: "0.16em", color: COLORS.gold, textTransform: "uppercase", marginTop: 6, minHeight: 13 }}
              className="mparo-logo-tagline"
            />
          </button>
          <nav className="mparo-desktop-nav">
            {NAV_LINKS.map((l) => (
              <button key={l.key} onClick={() => navigate(l.key)} className={`mparo-nav-link${page === l.key ? " mparo-active" : ""}`}>{l.label}</button>
            ))}
            <button onClick={() => goToBooking(navigate)} className="mparo-nav-cta" style={{
              background: COLORS.maroon, color: COLORS.white, padding: "12px 24px", borderRadius: 2,
              fontSize: 13.5, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", border: "none", cursor: "pointer",
            }}>Book Now</button>
          </nav>
          <button onClick={() => setMenuOpen((v) => !v)} className="mparo-mobile-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} color={COLORS.white} /> : <Menu size={20} color={COLORS.maroon} />}
          </button>
        </div>
        <div className="mparo-mobile-panel" id="mparo-mobile-menu">
          <div className="mparo-mobile-panel-inner" style={{ padding: "10px 24px 28px" }}>
            {NAV_LINKS.map((l, i) => (
              <button key={l.key} onClick={() => navigate(l.key)} className={`mparo-mobile-link${page === l.key ? " is-active" : ""}`}>
                <span className="mparo-mobile-index">0{i + 1}</span>
                <span className="mparo-mobile-label">{l.label}</span>
              </button>
            ))}
            <button className="mparo-cta-btn mparo-mobile-cta" data-variant="maroon" onClick={() => goToBooking(navigate)} style={{
              background: COLORS.maroon, color: COLORS.white, padding: "14px 20px", textAlign: "center",
              borderRadius: 2, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", border: "none", cursor: "pointer",
            }}>Book Now</button>
            <div className="mparo-mobile-contacts">
              <a href="tel:+256772405084"><Phone size={14} color={COLORS.gold} /> 0772 405 084</a>
              <a href="mailto:mparoguestapartments@gmail.com"><Mail size={14} color={COLORS.gold} /> Email us</a>
            </div>
          </div>
        </div>
        <div style={{ height: 3, background: `linear-gradient(90deg, ${COLORS.maroon}, ${COLORS.gold}, ${COLORS.maroon})` }} />
      </header>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer style={{ background: COLORS.maroonDark, color: "#E8DCC8", padding: "56px 0 24px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 36, marginBottom: 40 }} className="mparo-footer-grid">
          <div>
            <div className="display" style={{ color: COLORS.white, fontSize: 19, fontWeight: 600, marginBottom: 10 }}>MPARO</div>
            <p style={{ fontSize: 13, color: "#C9B99A", marginBottom: 6 }}>Home of Excellence — Hoima, Uganda</p>
            <p style={{ fontSize: 13, color: "#C9B99A" }}>Rooms · Apartments · Restaurant · Bar · Conference · Gardens · Transport</p>
          </div>
          <div>
            <h4 className="display" style={{ color: COLORS.white, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Explore</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {NAV_LINKS.map((l) => (
                <li key={l.key} style={{ marginBottom: 9, fontSize: 13 }}>
                  <button onClick={() => navigate(l.key)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, fontSize: 13 }}>{l.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="display" style={{ color: COLORS.white, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {SERVICES.map((s) => (
                <li key={s.id} style={{ marginBottom: 9, fontSize: 13 }}>
                  <button onClick={() => navigate("services", s.slug)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, fontSize: 13 }}>{s.name}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="display" style={{ color: COLORS.white, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Contact</h4>
            <p style={{ fontSize: 13, color: "#C9B99A", marginBottom: 8 }}>0772 405 084</p>
            <p style={{ fontSize: 13, color: "#C9B99A", marginBottom: 8 }}>0706 166 012</p>
            <p style={{ fontSize: 13, color: "#C9B99A", marginBottom: 8 }}>0772 473 600</p>
            <p style={{ fontSize: 13, color: "#C9B99A" }}>mparoguestapartments@gmail.com</p>
          </div>
        </div>
      </div>
      <div style={{ height: 4, marginTop: 24, background: `linear-gradient(90deg, ${COLORS.maroonDark}, ${COLORS.gold}, ${COLORS.maroonDark})` }} />
    </footer>
  );
}

function useSpotlight() {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--spot-x", `${x}%`);
    node.style.setProperty("--spot-y", `${y}%`);
  }, []);
  return [ref, onMove];
}

function SplitHero({ eyebrow, title, subtitle, page, navigate, slides, accent = "blobs", photoShape = "oval", ctas, chips, badge }) {
  const [heroIdx, setHeroIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % slides.length), 4600);
    return () => clearInterval(t);
  }, [slides.length]);

  const shapeRadius = photoShape === "blob" ? "62% 38% 33% 67% / 64% 42% 58% 36%" : "50%";

  return (
    <section className="mparo-splithero" style={{ position: "relative", padding: "56px 0 64px", background: COLORS.cream, overflow: "hidden", minHeight: 600, display: "flex", alignItems: "center" }}>
      {accent === "blobs" && (
        <>
          <div style={{ position: "absolute", top: "-8%", left: "-6%", width: 320, height: 320, borderRadius: "50%", background: COLORS.gold, opacity: 0.08, filter: "blur(70px)" }} />
          <div style={{ position: "absolute", bottom: "-10%", right: "4%", width: 280, height: 280, borderRadius: "50%", background: COLORS.sage, opacity: 0.08, filter: "blur(70px)" }} />
        </>
      )}
      {accent === "diagonal" && (
        <div style={{
          position: "absolute", top: 0, right: 0, width: "58%", height: "100%",
          background: COLORS.maroon, opacity: 0.055,
          clipPath: "polygon(32% 0, 100% 0, 100% 100%, 6% 100%)",
        }} />
      )}
      {accent === "petals" && (
        <>
          <div style={{ position: "absolute", top: "6%", left: "2%", width: 70, height: 70, borderRadius: shapeRadius, background: COLORS.goldLight, opacity: 0.5 }} />
          <div style={{ position: "absolute", bottom: "8%", left: "10%", width: 46, height: 46, borderRadius: "50%", background: COLORS.sage, opacity: 0.35 }} />
          <div style={{ position: "absolute", top: "12%", right: "3%", width: 90, height: 90, borderRadius: "40% 60% 55% 45% / 50% 45% 55% 50%", background: COLORS.cream2, opacity: 0.8 }} />
        </>
      )}
      <div className="mparo-splithero-grid" style={{ position: "relative", maxWidth: 1180, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 48, alignItems: "center", width: "100%" }}>
        <div>
          <FadeUp><p style={{ fontSize: 13, marginBottom: 12, color: "#8A7D6A" }}>
            <button onClick={() => navigate("home")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, fontSize: 13 }}>Home</button>
            <span style={{ margin: "0 6px" }}>/</span> {NAV_LINKS.find((l) => l.key === page)?.label}
          </p></FadeUp>
          <FadeUp delay={90}><span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 14 }}>{eyebrow}</span></FadeUp>
          <WordsIn as="h1" text={title} delay={160} stagger={60} style={{ fontSize: "clamp(32px, 5vw, 48px)", color: COLORS.maroonDark, fontWeight: 600, lineHeight: 1.12 }} />
          <FadeUp delay={520}><p style={{ fontSize: "clamp(15px, 2vw, 17px)", color: "#5B5045", maxWidth: 480, marginTop: 18, lineHeight: 1.6 }}>{subtitle}</p></FadeUp>
          {ctas && (
            <FadeUp delay={600}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
                {ctas.map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer" className="mparo-cta-btn" data-variant={c.variant || "maroon"} style={{
                    background: c.variant === "gold" ? COLORS.gold : COLORS.maroon,
                    color: COLORS.white,
                    padding: "13px 24px", fontSize: 13.5, fontWeight: 600, borderRadius: 2, display: "inline-block",
                  }}>{c.label}</a>
                ))}
              </div>
            </FadeUp>
          )}
          {chips && (
            <FadeUp delay={680}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
                {chips.map((c) => (
                  <button key={c.label} onClick={() => navigate(c.page, c.anchor)} className="mparo-hero-chip" style={{
                    padding: "8px 16px", fontSize: 12.5, fontWeight: 600, borderRadius: 20, cursor: "pointer",
                    border: `1px solid ${COLORS.line}`, background: COLORS.white, color: "#5B5045",
                  }}>{c.label}</button>
                ))}
              </div>
            </FadeUp>
          )}
        </div>
        <Reveal x={40} delay={150}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: "-14px", borderRadius: shapeRadius, border: `2px solid ${COLORS.gold}`, opacity: 0.4 }} />
            <div style={{ aspectRatio: "4/4.6", borderRadius: shapeRadius, overflow: "hidden", position: "relative" }}>
              {slides.map((s, i) => (
                <div key={i} style={{
                  position: "absolute", inset: 0, ...bgStyle(s, 130),
                  opacity: i === heroIdx ? 1 : 0, transition: "opacity 1.4s ease",
                  animation: "kenburns 10s ease-in-out infinite alternate",
                }} />
              ))}
            </div>
            {badge && (
              <div className="mparo-hero-badge" style={{
                position: "absolute", bottom: 8, left: -18, background: COLORS.white, border: `1px solid ${COLORS.line}`,
                borderRadius: 8, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, maxWidth: 220, zIndex: 3,
              }}>
                <span style={{
                  width: 34, height: 34, borderRadius: "50%", background: COLORS.cream2, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{badge.icon}</span>
                <span>
                  <strong className="display" style={{ display: "block", fontSize: 15, color: COLORS.maroon, fontWeight: 600 }}>{badge.title}</strong>
                  <span style={{ display: "block", fontSize: 11.5, color: "#8A7D6A" }}>{badge.text}</span>
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ImageSlider({ images, height = 380 }) {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % images.length), 4200);
    return () => clearInterval(timerRef.current);
  }, [images.length]);
  const go = (dir) => {
    clearInterval(timerRef.current);
    setIdx((i) => (i + dir + images.length) % images.length);
  };
  return (
    <div className="mparo-slider-wrap mparo-photo-zoom" style={{ position: "relative", height, overflow: "hidden", borderRadius: 2 }}>
      {images.map((im, i) => (
        <div key={i} className="mparo-zoom-img" style={{ position: "absolute", inset: 0, ...bgStyle(im), opacity: i === idx ? 1 : 0, transition: "opacity .6s ease, transform .6s cubic-bezier(.22,.9,.32,1)" }} />
      ))}
      {images.length > 1 && (
        <>
          <button aria-label="Previous photo" onClick={() => go(-1)} className="mparo-slider-arrow" style={{
            position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 34, height: 34,
            borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.9)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}><ChevronLeft size={18} color={COLORS.ink} /></button>
          <button aria-label="Next photo" onClick={() => go(1)} className="mparo-slider-arrow" style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", width: 34, height: 34,
            borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.9)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}><ChevronRight size={18} color={COLORS.ink} /></button>
          <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
            {images.map((_, i) => <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i === idx ? COLORS.white : "rgba(255,255,255,0.5)" }} />)}
          </div>
        </>
      )}
    </div>
  );
}

function MiniServiceCard({ service, navigate }) {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  const Icon = service.icon;
  useEffect(() => {
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % service.images.length), 3800);
    return () => clearInterval(timerRef.current);
  }, [service.images.length]);
  const go = (dir) => {
    clearInterval(timerRef.current);
    setIdx((i) => (i + dir + service.images.length) % service.images.length);
  };
  return (
    <div
      className="mparo-service-card-v2"
      onClick={() => navigate("services", service.slug)}
      style={{
        position: "relative", height: 440, borderRadius: 8, overflow: "hidden", cursor: "pointer",
        border: `1px solid ${COLORS.line}`,
      }}
    >
      <div className="mparo-photo-zoom" style={{ position: "absolute", inset: 0 }}>
        {service.images.map((im, i) => (
          <div key={i} className="mparo-zoom-img" style={{ position: "absolute", inset: 0, ...bgStyle(im), opacity: i === idx ? 1 : 0, transition: "opacity .5s ease, transform .6s cubic-bezier(.22,.9,.32,1)" }} />
        ))}
      </div>
      <div className="mparo-svc-scrim" style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(0deg, rgba(20,10,10,0.92) 0%, rgba(20,10,10,0.55) 32%, rgba(20,10,10,0.05) 58%, transparent 75%)",
        transition: "background .35s ease",
      }} />
      <div style={{ position: "absolute", top: 16, left: 16, width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
        <Icon size={18} color={COLORS.maroon} />
      </div>
      {service.images.length > 1 && (
        <>
          <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className="mparo-slider-arrow" style={{
            position: "absolute", left: 8, top: "42%", transform: "translateY(-50%)", width: 28, height: 28, borderRadius: "50%",
            border: "none", background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2,
          }}><ChevronLeft size={16} color={COLORS.ink} /></button>
          <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className="mparo-slider-arrow" style={{
            position: "absolute", right: 8, top: "42%", transform: "translateY(-50%)", width: 28, height: 28, borderRadius: "50%",
            border: "none", background: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2,
          }}><ChevronRight size={16} color={COLORS.ink} /></button>
        </>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "20px 20px 22px", zIndex: 2 }}>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: COLORS.goldLight, letterSpacing: "0.12em" }}>{service.id}</span>
        <h3 className="display" style={{ fontSize: 21, fontWeight: 600, margin: "6px 0 8px", color: COLORS.white }}>{service.name}</h3>
        <p className="mparo-svc-blurb" style={{ fontSize: 13, color: "#F0E5D8", marginBottom: 12, lineHeight: 1.5, maxHeight: 0, opacity: 0, overflow: "hidden", transition: "max-height .35s ease, opacity .3s ease, margin .35s ease" }}>{service.blurb}</p>
        <span className="mparo-arrow-link" style={{ fontSize: 12.5, fontWeight: 600, color: COLORS.white, borderBottom: `1px solid rgba(255,255,255,0.6)`, paddingBottom: 2 }}>
          Learn more <span className="mparo-arrow-glyph">→</span>
        </span>
      </div>
    </div>
  );
}

function ServiceCarousel({ navigate }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [paused, setPaused] = useState(false);
  const [vpW, setVpW] = useState(0);
  const vpRef = useRef(null);
  const startX = useRef(null);

  useEffect(() => {
    const update = () => setVisible(window.innerWidth < 640 ? 1 : window.innerWidth < 960 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const el = vpRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setVpW(el.clientWidth));
    ro.observe(el);
    setVpW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const gap = 20;
  const maxIndex = Math.max(0, SERVICES.length - visible);
  const current = Math.min(index, maxIndex);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  const go = useCallback((dir) => {
    setIndex((i) => {
      const next = i + dir;
      if (next < 0) return maxIndex;
      if (next > maxIndex) return 0;
      return next;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [paused, go]);

  const slideW = vpW ? (vpW - gap * (visible - 1)) / visible : 0;
  const x = -current * (slideW + gap);

  return (
    <div className="mparo-svc-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <button type="button" className="mparo-svc-carousel-arrow prev" aria-label="Previous services" onClick={() => go(-1)}>
        <ChevronLeft size={22} color={COLORS.maroon} />
      </button>
      <div
        ref={vpRef}
        className="mparo-svc-carousel-viewport"
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (startX.current == null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 42) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        <div
          className="mparo-svc-carousel-track"
          style={{
            gap,
            transform: `translateX(${x}px)`,
            transition: "transform .6s cubic-bezier(.22,1,.36,1)",
          }}
        >
          {SERVICES.map((s) => (
            <div key={s.id} style={{ flex: `0 0 ${slideW || 280}px`, minWidth: 0 }}>
              <MiniServiceCard service={s} navigate={navigate} />
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="mparo-svc-carousel-arrow next" aria-label="Next services" onClick={() => go(1)}>
        <ChevronRight size={22} color={COLORS.maroon} />
      </button>
      <div className="mparo-svc-carousel-dots">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show services ${i + 1}`}
            className={`mparo-svc-carousel-dot${i === current ? " is-active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  border: "none", borderBottom: `1.5px solid ${COLORS.line}`, padding: "10px 2px", fontSize: 14,
  fontFamily: "'Work Sans', sans-serif", background: "transparent", borderRadius: 0, color: COLORS.ink, width: "100%",
  transition: "border-color .2s ease",
};

function Field({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.ink, letterSpacing: "0.02em" }}>{label}</label>
      {children}
    </div>
  );
}

function InfoRow({ icon, title, text, last = false }) {
  return (
    <div style={{ display: "flex", gap: 14, marginBottom: last ? 0 : 18, alignItems: "flex-start" }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.maroon, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div>
        <strong style={{ display: "block", fontSize: 14.5, marginBottom: 2 }}>{title}</strong>
        <p style={{ fontSize: 13.5, color: "#5B5045" }}>{text}</p>
      </div>
    </div>
  );
}

function SubmittedNote({ title, text }) {
  return (
    <div style={{ background: COLORS.white, borderRadius: 6, padding: 40, textAlign: "center", border: `1px solid ${COLORS.line}` }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", background: COLORS.sage, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <Send size={20} color={COLORS.white} />
      </div>
      <h3 style={{ fontSize: 19, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 14, color: "#5B5045" }}>{text}</p>
    </div>
  );
}

function buildMailtoLink(subject, fields) {
  const body = Object.entries(fields)
    .map(([label, value]) => `${label}: ${value && String(value).trim() ? value : "Not provided"}`)
    .join("\n");
  return `mailto:mparoguestapartments@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Sends the form straight to the hotel inbox automatically — no email app or
// manual "Send" click needed from the visitor. Free, no signup, no API key.
// IMPORTANT: the very first submission ever made to this address triggers a
// one-time confirmation email from FormSubmit that must be opened and clicked
// to activate delivery — after that, every submission arrives normally.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/mparoguestapartments@gmail.com";

async function submitToMparo(payload) {
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Submission failed");
  return res.json();
}

function ErrorFallback({ mailtoHref }) {
  return (
    <div style={{ marginTop: 12, textAlign: "center" }}>
      <p style={{ fontSize: 12.5, color: "#A33A3A", marginBottom: 6 }}>
        We couldn't send that automatically just now. You can also:
      </p>
      <a href={mailtoHref} style={{ fontSize: 12.5, fontWeight: 600, color: COLORS.maroon, textDecoration: "underline" }}>
        Email us directly with these details
      </a>
      <span style={{ fontSize: 12.5, color: "#8A7D6A" }}> — or reach us on WhatsApp / by phone.</span>
    </div>
  );
}

function BookingFormFields({ selectedService = "" }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const prefilled = BOOKING_SERVICE_NAMES.includes(selectedService) ? selectedService : "";
  const [service, setService] = useState(prefilled);

  useEffect(() => {
    setService(BOOKING_SERVICE_NAMES.includes(selectedService) ? selectedService : "");
  }, [selectedService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    const f = e.target;
    const fields = {
      "Full name": f.fullName.value,
      "Phone number": f.phone.value,
      "Service": f.service.value,
      "Number of guests": f.guests.value || "Not specified",
      "Check-in / event date": f.checkin.value || "Not specified",
      "Check-out date": f.checkout.value || "Not specified",
      "Additional details": f.details.value || "None",
    };
    setLoading(true);
    try {
      await submitToMparo({
        _subject: "New booking request — Mparo Guest Apartment Hotel",
        _template: "table",
        _captcha: "false",
        ...fields,
      });
      setSubmitted(true);
    } catch {
      setMailtoHref(buildMailtoLink("New booking request — Mparo Guest Apartment Hotel", fields));
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return <SubmittedNote title="Thank you — your booking request is in" text="Our team will confirm availability against the calendar and get back to you shortly by phone or email." />;
  }
  return (
    <form onSubmit={handleSubmit} style={{ background: COLORS.white, padding: '36px 32px', borderRadius: 6, border: `1px solid ${COLORS.line}` }}>
      {prefilled && (
        <p style={{ fontSize: 13.5, color: COLORS.maroon, background: COLORS.cream, borderLeft: `3px solid ${COLORS.gold}`, padding: "10px 14px", marginBottom: 18, lineHeight: 1.5 }}>
          You're booking <strong>{prefilled}</strong>. Change the service below if you meant something else.
        </p>
      )}
      <div className="mparo-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Full name"><input type="text" name="fullName" placeholder="Your full name" style={inputStyle} required /></Field>
        <Field label="Phone number"><input type="tel" name="phone" placeholder="07XX XXX XXX" style={inputStyle} required /></Field>
      </div>
      <div className="mparo-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Service">
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
            className={prefilled ? "mparo-prefill-pulse" : undefined}
            style={inputStyle}
          >
            <option value="" disabled>Choose a service</option>
            {BOOKING_SERVICE_NAMES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </Field>
        <Field label="Number of guests"><input type="number" name="guests" placeholder="e.g. 2" style={inputStyle} /></Field>
      </div>
      <div className="mparo-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Check-in / event date"><input type="date" name="checkin" style={inputStyle} required /></Field>
        <Field label="Check-out date (if applicable)"><input type="date" name="checkout" style={inputStyle} /></Field>
      </div>
      <Field label="Anything else we should know">
        <textarea name="details" placeholder="Special requests, arrival time, etc." style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} />
      </Field>
      <button type="submit" disabled={loading} className="mparo-cta-btn" data-variant="maroon" style={{ width: "100%", background: COLORS.maroon, color: COLORS.white, border: "none", padding: 14, fontSize: 14.5, fontWeight: 600, borderRadius: 2, cursor: loading ? "wait" : "pointer", marginTop: 10, opacity: loading ? 0.75 : 1 }}>
        {loading ? "Sending…" : "Send booking request"}
      </button>
      {error && <ErrorFallback mailtoHref={mailtoHref} />}
      <p style={{ fontSize: 12, color: "#8A7D6A", marginTop: 12, textAlign: "center" }}>No payment needed now — you'll pay on arrival.</p>
    </form>
  );
}

const INQUIRY_TOPICS = [
  "General question",
  "Guest Rooms",
  "Apartments",
  "Restaurant",
  "Bar",
  "Conference Facilities",
  "Gardens & Events",
  "Transportation",
  "Event planning & pricing (wedding, kwanjula, retreat)",
  "Group or corporate booking",
  "Feedback about a recent stay",
  "Something else",
];

function InquiryFormFields() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    const f = e.target;
    const fields = {
      "Full name": f.fullName.value,
      "Email address": f.email.value,
      "Phone number": f.phone.value || "Not provided",
      "Topic": f.topic.value,
      "Message": f.message.value,
    };
    setLoading(true);
    try {
      await submitToMparo({
        _subject: "New enquiry — Mparo Guest Apartment Hotel",
        _template: "table",
        _captcha: "false",
        ...fields,
      });
      setSubmitted(true);
    } catch {
      setMailtoHref(buildMailtoLink("New enquiry — Mparo Guest Apartment Hotel", fields));
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return <SubmittedNote title="Thank you — we've received your message" text="A member of our team will read it and reply by email or phone, usually within a business day." />;
  }
  return (
    <form onSubmit={handleSubmit} style={{ background: COLORS.white, padding: '36px 32px', borderRadius: 6, border: `1px solid ${COLORS.line}` }}>
      <div className="mparo-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Full name"><input type="text" name="fullName" placeholder="Your full name" style={inputStyle} required /></Field>
        <Field label="Email address"><input type="email" name="email" placeholder="you@example.com" style={inputStyle} required /></Field>
      </div>
      <div className="mparo-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Phone number (optional)"><input type="tel" name="phone" placeholder="07XX XXX XXX" style={inputStyle} /></Field>
        <Field label="What's this about?">
          <select name="topic" style={inputStyle}>
            {INQUIRY_TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Your message">
        <textarea name="message" placeholder="Tell us what you'd like to know — the more detail, the better we can help." style={{ ...inputStyle, minHeight: 140, resize: "vertical" }} required />
      </Field>
      <button type="submit" disabled={loading} className="mparo-cta-btn" data-variant="maroon" style={{ width: "100%", background: COLORS.maroon, color: COLORS.white, border: "none", padding: 14, fontSize: 14.5, fontWeight: 600, borderRadius: 2, cursor: loading ? "wait" : "pointer", marginTop: 14, opacity: loading ? 0.75 : 1 }}>
        {loading ? "Sending…" : "Send message"}
      </button>
      {error && <ErrorFallback mailtoHref={mailtoHref} />}
      <p style={{ fontSize: 12, color: "#8A7D6A", marginTop: 12, textAlign: "center" }}>This isn't a booking — just a question? This is the right form.</p>
    </form>
  );
}

function FaqItem({ faq, open, onToggle }) {
  return (
    <div style={{ borderBottom: `1px solid ${COLORS.line}` }}>
      <button onClick={onToggle} className="mparo-faq-q" style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "18px 0", textAlign: "left", fontSize: 15, fontWeight: 600, color: COLORS.ink, transition: "color .15s ease",
      }}>
        {faq.q}
        <ChevronDown size={18} color={COLORS.gold} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s ease", flexShrink: 0, marginLeft: 12 }} />
      </button>
      {open && <p style={{ fontSize: 14, color: "#5B5045", paddingBottom: 18, lineHeight: 1.65 }}>{faq.a}</p>}
    </div>
  );
}

function Lightbox({ photos, index, onClose, onNav }) {
  const photo = photos[index];
  const [mounted, setMounted] = useState(false);
  const handleKey = useCallback((e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") onNav(-1);
    if (e.key === "ArrowRight") onNav(1);
  }, [onClose, onNav]);
  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    const t = requestAnimationFrame(() => setMounted(true));
    return () => { window.removeEventListener("keydown", handleKey); cancelAnimationFrame(t); };
  }, [handleKey]);
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(20,14,10,0.88)", zIndex: 100, display: "flex",
      alignItems: "center", justifyContent: "center", padding: 24,
      opacity: mounted ? 1 : 0, transition: "opacity .25s ease",
    }}>
      <button onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close" style={{
        position: "absolute", top: 22, right: 26, background: "rgba(255,255,255,0.12)", border: "none",
        borderRadius: "50%", width: 40, height: 40, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
      }}><X size={20} color="#fff" /></button>
      <button onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Previous" style={{
        position: "absolute", left: 24, background: "rgba(255,255,255,0.12)", border: "none", borderRadius: "50%",
        width: 44, height: 44, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
      }}><ChevronLeft size={22} color="#fff" /></button>
      <button onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Next" style={{
        position: "absolute", right: 24, background: "rgba(255,255,255,0.12)", border: "none", borderRadius: "50%",
        width: 44, height: 44, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
      }}><ChevronRight size={22} color="#fff" /></button>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 900, width: "100%", transform: mounted ? "scale(1)" : "scale(0.94)", transition: "transform .3s ease" }}>
        <div style={{ aspectRatio: "16/10", borderRadius: 4, ...bgStyle(photo, 140) }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, color: "#F3E9DC", fontSize: 14 }}>
          <span style={{ fontWeight: 600 }}>{photo.label}</span>
          <span style={{ color: "#C9B99A" }}>{index + 1} / {photos.length} · {photo.category}</span>
        </div>
      </div>
    </div>
  );
}

function ShapeDivider({ color, flip = false, height = 130 }) {
  const gradientDir = flip ? "to top" : "to bottom";
  return (
    <div className="mparo-fade-divider" style={{
      position: "absolute", left: 0, right: 0, [flip ? "top" : "bottom"]: -1, height,
      background: `linear-gradient(${gradientDir}, transparent, ${color})`,
      zIndex: 2, pointerEvents: "none",
    }} />
  );
}

function TeamCard({ member, index }) {
  const offset = index % 2 === 1;
  return (
    <div className="mparo-team-card" style={{
      background: COLORS.white, borderRadius: 4, overflow: "hidden",
      border: `1px solid ${COLORS.line}`, marginTop: offset ? 30 : 0,
    }}>
      <div style={{ position: "relative", aspectRatio: "3/3.2", overflow: "hidden" }}>
        <div className="mparo-team-photo-img" style={{
          position: "absolute", inset: 0, ...bgStyle(member, 150), transition: "transform .4s ease",
        }} />
        <div className="mparo-team-overlay" style={{
          position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(43,20,20,0.94), rgba(43,20,20,0) 65%)",
          display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 22, opacity: 0, transition: "opacity .3s ease",
        }}>
          <div style={{ display: "flex", gap: 10 }}>
            <a href={`mailto:${member.email}`} className="mparo-team-icon" style={{
              width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.18)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}><Mail size={15} color={COLORS.white} /></a>
            <a href={`tel:${member.phone}`} className="mparo-team-icon" style={{
              width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.18)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}><Phone size={15} color={COLORS.white} /></a>
          </div>
        </div>
      </div>
      <div style={{ padding: "20px 18px 24px", textAlign: "center" }}>
        <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 3 }}>{member.name}</h3>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: COLORS.gold, letterSpacing: "0.08em", textTransform: "uppercase" }}>{member.role}</span>
        <p style={{ fontSize: 13, color: "#5B5045", marginTop: 10, lineHeight: 1.55 }}>{member.bio}</p>
      </div>
    </div>
  );
}

/* ============================== PAGES ============================== */

function HomePage({ navigate }) {
  const [heroIdx, setHeroIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <section className="mparo-hero-home" style={{ position: "relative", minHeight: 620, display: "flex", alignItems: "center", color: COLORS.white, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {HERO_SLIDES.map((s, i) => (
            <div key={i} style={{
              position: "absolute", inset: 0, ...bgStyle(s, 120),
              opacity: i === heroIdx ? 1 : 0, transition: "opacity 1.6s ease",
              animation: "kenburns 9s ease-in-out infinite alternate",
            }} />
          ))}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(10,6,6,0.22) 0%, rgba(10,6,6,0.06) 32%, transparent 52%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(8,5,5,0.5) 0%, rgba(8,5,5,0.28) 34%, rgba(8,5,5,0.08) 56%, transparent 72%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: "0 auto", padding: "0 24px", width: "100%" }}>
          <FadeUp delay={0}><span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.goldLight, display: "block", marginBottom: 14, textShadow: "0 1px 4px rgba(0,0,0,0.5), 0 1px 10px rgba(0,0,0,0.3)" }}>Mparo</span></FadeUp>
          <WordsIn
            as="h1"
            text="A home of excellence, in the heart of Hoima"
            delay={150}
            stagger={65}
            style={{ fontSize: "clamp(30px, 6.5vw, 52px)", color: COLORS.white, maxWidth: 720, marginBottom: 20, fontWeight: 600, lineHeight: 1.1, textShadow: "0 2px 6px rgba(0,0,0,0.55), 0 1px 22px rgba(0,0,0,0.35)" }}
          />
          <FadeUp delay={780}><p style={{ fontSize: "clamp(15px, 2.4vw, 17.5px)", maxWidth: 560, color: COLORS.white, fontWeight: 450, marginBottom: 32, lineHeight: 1.6, textShadow: "0 1px 3px rgba(0,0,0,0.65), 0 2px 14px rgba(0,0,0,0.45)" }}>Spacious rooms, self-contained apartments, guest transport, Ugandan hospitality, tranquil gardens and a conference hall built for every occasion — all under one roof at Mparo.</p></FadeUp>
          <FadeUp delay={900}><div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button onClick={() => goToBooking(navigate, "Guest Rooms")} className="mparo-btn-primary" data-variant="gold" style={{ background: COLORS.gold, color: COLORS.white, padding: "15px 26px", fontSize: 14.5, fontWeight: 600, borderRadius: 2, transition: "background .15s ease", border: "none", cursor: "pointer" }}>Book a stay</button>
            <button onClick={() => goToBooking(navigate, "Gardens & Events")} className="mparo-btn-outline" style={{ border: "1.5px solid rgba(255,255,255,0.7)", color: COLORS.white, padding: "15px 26px", fontSize: 14.5, fontWeight: 600, borderRadius: 2, transition: "background .15s ease", background: "none", cursor: "pointer" }}>Plan an event</button>
          </div></FadeUp>
        </div>
      </section>

      <Marquee items={["Guest Rooms", "Apartments", "Restaurant", "Bar", "Conference Facilities", "Gardens & Events", "Transportation", "Home of Excellence"]} />

      <section style={{ position: "relative", padding: "88px 0", background: COLORS.white, overflow: "visible" }}>
        <div style={{ position: "absolute", top: 60, left: -100, width: 260, height: 260, borderRadius: "50%", background: COLORS.gold, opacity: 0.07, filter: "blur(60px)" }} />
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal><div style={{ maxWidth: 640, margin: "0 auto 48px", textAlign: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>What we offer</span>
            <AnimatedHeading text="Seven ways to experience Mparo" style={{ fontSize: 34, fontWeight: 600 }} />
            <p style={{ color: "#5B5045", fontSize: 16, marginTop: 12 }}>From an overnight stay to a full wedding weekend, every service is delivered with the same standard of care.</p>
          </div></Reveal>
          <Reveal distance={20}>
            <ServiceCarousel navigate={navigate} />
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "88px 0", background: COLORS.cream }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal><div style={{ maxWidth: 620, marginBottom: 44 }}>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>A look inside</span>
            <AnimatedHeading text="Gallery" style={{ fontSize: 34, fontWeight: 600 }} />
            <p style={{ color: "#5B5045", fontSize: 16, marginTop: 12 }}>A glimpse of our rooms, apartments, gardens, grounds and transport — the full gallery holds many more.</p>
          </div></Reveal>
          <div className="mparo-gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "170px 170px", gap: 12 }}>
            {GALLERY_TEASER.map((g, i) => (
              <Reveal key={i} delay={i * 80} distance={18} style={{ gridRow: g.tall ? "1 / 3" : undefined }}>
                <div className="mparo-gallery-item mparo-photo-zoom" onClick={() => navigate("gallery")} style={{
                  borderRadius: 2, position: "relative", height: "100%",
                  overflow: "hidden", display: "flex", alignItems: "flex-end", padding: 16,
                }}>
                  <div className="mparo-zoom-img" style={{ position: "absolute", inset: 0, ...bgStyle(g) }} />
                  <span style={{ position: "relative", zIndex: 2, color: COLORS.white, fontSize: 13, fontWeight: 600, textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>{g.label}</span>
                  <div style={{ position: "absolute", inset: 0, background: "rgba(43,33,28,0.15)" }} />
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button className="mparo-cta-btn" data-variant="maroon" onClick={() => navigate("gallery")} style={{ background: COLORS.maroon, color: COLORS.white, padding: "14px 26px", fontSize: 14, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>View full gallery</button>
          </div>
        </div>
      </section>

      <section style={{ padding: "88px 0", background: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <Reveal distance={30}><div className="mparo-photo-zoom" style={{ aspectRatio: "4/5", borderRadius: 2, overflow: "hidden" }}>
              <div className="mparo-zoom-img" style={{ width: "100%", height: "100%", ...bgStyle({ photo: REAL_PHOTOS.exteriorDriveway }, 160) }} />
            </div></Reveal>
            <Reveal delay={120} distance={30}><div>
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>Our story</span>
              <h2 style={{ fontSize: 32, fontWeight: 600, marginBottom: 18 }}>Gracious hospitality, built on the highest standards in Hoima</h2>
              <p style={{ color: "#5B5045", fontSize: 15.5, marginBottom: 16, lineHeight: 1.65 }}>Mparo Guest Apartment Hotel was built to be more than a place to sleep — it's a destination for rest, celebration and business, 100 metres off Masindi Road.</p>
              <div style={{ display: "flex", gap: 32, marginTop: 20, flexWrap: "wrap", marginBottom: 26 }}>
                {[[150, "", "Conference seating"], [7, "", "Services on one site"], [100, "%", "Ugandan hospitality"]].map(([n, suf, l]) => (
                  <div key={l} style={{ borderLeft: `2px solid ${COLORS.gold}`, paddingLeft: 12 }}>
                    <strong className="display" style={{ display: "block", fontSize: 24, color: COLORS.maroon }}><Counter value={n} suffix={suf} /></strong>
                    <span style={{ fontSize: 12.5, color: "#5B5045" }}>{l}</span>
                  </div>
                ))}
              </div>
              <button className="mparo-cta-btn" data-variant="maroon" onClick={() => navigate("about")} style={{ background: COLORS.maroon, color: COLORS.white, padding: "13px 24px", fontSize: 13.5, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>Learn more about us</button>
            </div></Reveal>
          </div>
        </div>
      </section>

      <section style={{ position: "relative", padding: "90px 0 96px", background: COLORS.maroon, textAlign: "center", color: COLORS.white, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -70, right: -70, width: 260, height: 260, borderRadius: "50%", background: COLORS.goldLight, opacity: 0.07, filter: "blur(70px)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -60, width: 240, height: 240, borderRadius: "50%", background: COLORS.sage, opacity: 0.08, filter: "blur(70px)" }} />
        <Reveal><div style={{ position: "relative", maxWidth: 560, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: COLORS.white, fontSize: 28, fontWeight: 600, marginBottom: 12 }}>Ready to plan your stay?</h2>
          <p style={{ color: "#F3E9DC", fontSize: 15.5, marginBottom: 26 }}>Send a booking request or an event enquiry and our team will confirm availability directly with you.</p>
          <button className="mparo-cta-btn" data-variant="gold" onClick={() => goToBooking(navigate)} style={{ background: COLORS.gold, color: COLORS.white, padding: "15px 28px", fontSize: 14.5, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>Get in touch</button>
        </div></Reveal>
      </section>
    </>
  );
}

function ServicesPage({ navigate }) {
  return (
    <>
      <SplitHero
        page="services" navigate={navigate} eyebrow="What we offer" title="Our Services"
        subtitle="Seven ways to experience Mparo, each delivered with the same standard of Ugandan hospitality."
        slides={SERVICES_HERO_SLIDES} accent="diagonal"
        chips={SERVICES.map((s) => ({ label: s.name, page: "services", anchor: s.slug }))}
        badge={{ icon: <Users size={16} color={COLORS.maroon} />, title: "150 guests", text: "Conference capacity" }}
      />

      <section style={{ padding: "48px 0", background: COLORS.cream }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 32, textAlign: "center" }}>
          {[[7, "", "Services under one roof"], [150, "", "Conference seating"], [100, "%", "Ugandan hospitality"], [1, "", "Standard, every time"]].map(([n, suf, l], i) => (
            <Reveal key={l} delay={i * 100} distance={22}>
              <strong className="display" style={{ display: "block", fontSize: 32, color: COLORS.maroon, fontWeight: 600 }}><Counter value={n} suffix={suf} /></strong>
              <span style={{ fontSize: 12.5, color: "#5B5045" }}>{l}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        const reversed = i % 2 === 1;
        return (
          <section key={s.id} id={s.slug} style={{ padding: "72px 0", background: i % 2 === 0 ? COLORS.white : COLORS.cream, overflow: "hidden" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
              <div className="mparo-svc-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
                <Reveal x={reversed ? 40 : -40} style={{ order: reversed ? 2 : 1 }}><ImageSlider images={s.images} /></Reveal>
                <Reveal x={reversed ? -40 : 40} delay={100} style={{ order: reversed ? 1 : 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div className="mparo-icon-badge" style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.maroon, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "transform .2s ease" }}>
                      <Icon size={19} color={COLORS.white} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.gold, letterSpacing: "0.1em" }}>{s.id} — {s.name.toUpperCase()}</span>
                  </div>
                  <h2 style={{ fontSize: 30, fontWeight: 600, marginBottom: 8 }}>{s.tagline}</h2>
                  <p style={{ color: "#5B5045", fontSize: 15.5, lineHeight: 1.65, marginBottom: 22 }}>{s.description}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginBottom: 26 }}>
                    {s.features.map((f) => (
                      <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <Check size={15} color={COLORS.sage} style={{ marginTop: 3, flexShrink: 0 }} />
                        <span style={{ fontSize: 13.5, color: COLORS.ink }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => goToBooking(navigate, s.name)} className="mparo-btn-primary mparo-arrow-link" data-variant="maroon" style={{ background: COLORS.maroon, color: COLORS.white, padding: "14px 26px", fontSize: 14, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>{s.cta} <span className="mparo-arrow-glyph">→</span></button>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
      <section style={{ position: "relative", padding: "90px 0 96px", background: COLORS.maroon, textAlign: "center", color: COLORS.white, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -70, left: -70, width: 260, height: 260, borderRadius: "50%", background: COLORS.goldLight, opacity: 0.07, filter: "blur(70px)" }} />
        <div style={{ position: "absolute", bottom: -80, right: -60, width: 240, height: 240, borderRadius: "50%", background: COLORS.sage, opacity: 0.08, filter: "blur(70px)" }} />
        <Reveal><div style={{ position: "relative", maxWidth: 620, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: COLORS.white, fontSize: 28, fontWeight: 600, marginBottom: 12 }}>Not sure what fits your event?</h2>
          <p style={{ color: "#F3E9DC", fontSize: 15.5, marginBottom: 26 }}>Tell us what you're planning and our team will help you put the right combination of services together.</p>
          <button className="mparo-cta-btn" data-variant="gold" onClick={() => goToBooking(navigate)} style={{ background: COLORS.gold, color: COLORS.white, padding: "15px 28px", fontSize: 14.5, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>Get in touch</button>
        </div></Reveal>
      </section>
    </>
  );
}

function GalleryPage({ navigate }) {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const filtered = filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === filter);
  const navLightbox = (dir) => setLightboxIndex((i) => (i + dir + filtered.length) % filtered.length);

  return (
    <>
      <SplitHero page="gallery" navigate={navigate} eyebrow="A look inside" title="Gallery" subtitle="Rooms, apartments, dining, gardens, grounds and transport — browse the full Mparo experience." slides={GALLERY_HERO_SLIDES} />
      <section style={{ padding: "56px 0 88px", background: COLORS.cream }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal><div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 36 }}>
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`mparo-filter-btn${filter === c ? " mparo-active" : ""}`} style={{
                padding: "10px 20px", fontSize: 13.5, fontWeight: 600, borderRadius: 20, cursor: "pointer",
                border: `1px solid ${filter === c ? COLORS.maroon : COLORS.line}`,
                background: filter === c ? COLORS.maroon : COLORS.white, color: filter === c ? COLORS.white : "#5B5045",
                transition: "border-color .15s ease, background .15s ease, transform .15s ease",
              }}>{c}</button>
            ))}
          </div></Reveal>
          <div className="mparo-photo-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {filtered.map((p, i) => (
              <Reveal key={p.label} delay={(i % 6) * 70} distance={16}>
                <div className="mparo-photo-tile mparo-photo-zoom" onClick={() => setLightboxIndex(i)} style={{
                  aspectRatio: "4/3", borderRadius: 2, position: "relative", overflow: "hidden",
                  display: "flex", alignItems: "flex-end", padding: 14,
                }}>
                  <div className="mparo-zoom-img" style={{ position: "absolute", inset: 0, ...bgStyle(p) }} />
                  <div style={{ position: "absolute", inset: 0, background: "rgba(43,33,28,0.12)" }} />
                  <span style={{ position: "relative", zIndex: 2, color: COLORS.white, fontSize: 12.5, fontWeight: 600, textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>{p.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {lightboxIndex !== null && <Lightbox photos={filtered} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNav={navLightbox} />}
    </>
  );
}

function AboutPage({ navigate }) {
  return (
    <>
      <SplitHero page="about" navigate={navigate} eyebrow="Our story" title="About Mparo" subtitle="A home of excellence, built on gracious hospitality and the highest standards in Hoima." slides={ABOUT_HERO_SLIDES} />
      <section style={{ padding: "80px 0", background: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <Reveal x={-40}><div>
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>Who we are</span>
              <h2 style={{ fontSize: 32, fontWeight: 600, marginBottom: 18 }}>Built to be more than a place to sleep</h2>
              <p style={{ color: "#5B5045", fontSize: 15.5, marginBottom: 16, lineHeight: 1.7 }}>Mparo Guest Apartment Hotel Ltd sits 100 metres off Masindi Road, opposite Amagasane in Mparo, Hoima. We were built to be a destination — for rest, for celebration, and for business — not just a stop along the way.</p>
              <p style={{ color: "#5B5045", fontSize: 15.5, marginBottom: 16, lineHeight: 1.7 }}>We pride ourselves on the gracious hospitality of our staff and some of the highest standards of accommodation in Hoima. Every guest room, every plate served in our restaurant, and every event hosted in our gardens carries that same standard.</p>
              <p style={{ color: "#5B5045", fontSize: 15.5, lineHeight: 1.7 }}>Over the years, our tranquil gardens have hosted countless weddings, kwanjulas, baby showers and family celebrations, while our conference room has welcomed businesses from across the region for meetings, seminars and retreats.</p>
            </div></Reveal>
            <Reveal x={40} delay={100}>
              <div className="mparo-collage-v2" style={{ position: "relative", paddingBottom: 34, paddingRight: 28, paddingTop: 22, paddingLeft: 22 }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: 170, height: 170, borderRadius: "50%", background: COLORS.gold, opacity: 0.1 }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, width: 120, height: 120, borderRadius: "50%", background: COLORS.sage, opacity: 0.12 }} />

                <div className="mparo-photo-zoom" style={{ position: "relative", aspectRatio: "4/4.8", borderRadius: 10, overflow: "hidden", border: `1px solid ${COLORS.line}` }}>
                  <div className="mparo-zoom-img" style={{ width: "100%", height: "100%", ...bgStyle({ photo: REAL_PHOTOS.exteriorDriveway }, 150) }} />
                </div>

                <div className="mparo-collage-frame" style={{
                  position: "absolute", bottom: 4, right: -6, width: "54%",
                  background: COLORS.white, padding: 8, borderRadius: 10, border: `1px solid ${COLORS.line}`, zIndex: 2,
                }}>
                  <div className="mparo-photo-zoom" style={{ aspectRatio: "1/1", borderRadius: 6, overflow: "hidden" }}>
                    <div className="mparo-zoom-img" style={{ width: "100%", height: "100%", ...bgStyle({ photo: REAL_PHOTOS.conferenceRoomA }, 150) }} />
                  </div>
                </div>

                <div className="mparo-collage-badge" style={{
                  position: "absolute", top: 0, left: 0, width: 96, height: 96, borderRadius: "50%",
                  overflow: "hidden", border: `4px solid ${COLORS.cream}`, outline: `2px solid ${COLORS.gold}`, zIndex: 2,
                }}>
                  <div style={{ width: "100%", height: "100%", ...bgStyle({ photo: REAL_PHOTOS.gardenLawn }, 150) }} />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <section style={{ padding: "56px 0", background: COLORS.maroon, color: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 32, textAlign: "center" }}>
          {[[150, "", "Conference seating capacity"], [7, "", "Distinct services on one site"], [100, "%", "Ugandan hospitality"], [1, "", "Tranquil garden destination"]].map(([n, suf, l], i) => (
            <Reveal key={l} delay={i * 100} distance={16}>
              <strong className="display" style={{ display: "block", fontSize: 38, color: COLORS.white, fontWeight: 600 }}><Counter value={n} suffix={suf} /></strong>
              <span style={{ fontSize: 13.5, color: "#F3E9DC" }}>{l}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section style={{ padding: "88px 0 100px", background: COLORS.cream }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <Reveal><div style={{ maxWidth: 620, margin: "0 auto 56px", textAlign: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>What guides us</span>
            <AnimatedHeading text="Our values" style={{ fontSize: 32, fontWeight: 600 }} />
          </div></Reveal>
          <div className="mparo-values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              const offset = i % 2 === 1;
              return (
                <Reveal key={v.title} delay={i * 90} distance={26} style={{ marginTop: offset ? 26 : 0 }}>
                  <div className="mparo-value-card" style={{
                    position: "relative", background: COLORS.white, borderRadius: 4, padding: "30px 26px 26px",
                    overflow: "hidden", border: `1px solid ${COLORS.line}`,
                  }}>
                    <div className="mparo-value-topbar" style={{ position: "absolute", top: 0, left: 0, height: 3, width: "28%", background: COLORS.gold, transition: "width .35s ease" }} />
                    <span style={{
                      position: "absolute", top: 4, right: 14, fontFamily: "'Fraunces', serif", fontSize: 56, fontWeight: 600,
                      color: COLORS.maroon, opacity: 0.06, lineHeight: 1, userSelect: "none",
                    }}>{String(i + 1).padStart(2, "0")}</span>
                    <div className="mparo-icon-badge" style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.cream2, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, transition: "background .2s ease, transform .3s ease" }}>
                      <Icon size={20} color={COLORS.maroon} />
                    </div>
                    <h3 style={{ fontSize: 16.5, fontWeight: 600, marginBottom: 8, position: "relative" }}>{v.title}</h3>
                    <p style={{ fontSize: 13.5, color: "#5B5045", lineHeight: 1.6, position: "relative" }}>{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <Reveal x={-40}><div style={{ border: `1px solid ${COLORS.line}`, borderRadius: 2, overflow: "hidden", height: 320 }}>
              <iframe title="Mparo Guest Apartments Hoima location map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3832.7270853975633!2d31.37921807314536!3d1.4338498361213166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1764db1121d745a3%3A0xe4525c82c1657b33!2sMPARO%20GUEST%20APARTMENTS%20HOIMA!5e0!3m2!1sen!2sug!4v1786890073239!5m2!1sen!2sug" style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
            </div></Reveal>
            <Reveal x={40} delay={100}><div>
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>Why Hoima</span>
              <h2 style={{ fontSize: 30, fontWeight: 600, marginBottom: 16 }}>Set in the quiet countryside, close to everything you need</h2>
              <p style={{ color: "#5B5045", fontSize: 15.5, marginBottom: 20, lineHeight: 1.7 }}>Just 100 metres off Masindi Road, Mparo offers the calm of the countryside without being far from the centre of Hoima — the cleanest air and some of the most beautiful scenery the region has to offer, right outside your door.</p>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <MapPin size={18} color={COLORS.maroon} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 14, color: COLORS.ink }}>100 meters off Masindi Road, Opp Amagasane, Mparo, Hoima</span>
              </div>
            </div></Reveal>
          </div>
        </div>
      </section>
      <section style={{ position: "relative", padding: "84px 0 90px", background: COLORS.maroonDark, textAlign: "center", color: COLORS.white, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -70, right: -60, width: 240, height: 240, borderRadius: "50%", background: COLORS.gold, opacity: 0.07, filter: "blur(70px)" }} />
        <Reveal><div style={{ position: "relative", maxWidth: 560, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: COLORS.white, fontSize: 26, fontWeight: 600, marginBottom: 12 }}>Come experience it for yourself</h2>
          <p style={{ color: "#F3E9DC", fontSize: 15, marginBottom: 24 }}>We'd love to welcome you to Mparo — for a stay, a meal, or a celebration.</p>
          <button className="mparo-cta-btn" data-variant="gold" onClick={() => goToBooking(navigate)} style={{ background: COLORS.gold, color: COLORS.white, padding: "14px 26px", fontSize: 14, fontWeight: 600, borderRadius: 2, border: "none", cursor: "pointer" }}>Get in touch</button>
        </div></Reveal>
      </section>
    </>
  );
}

function ContactPage({ navigate, bookingIntent }) {
  const [activeTab, setActiveTab] = useState(bookingIntent?.tab || "booking");
  const [openFaq, setOpenFaq] = useState(0);
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  useEffect(() => {
    if (!bookingIntent) return;
    if (bookingIntent.tab) setActiveTab(bookingIntent.tab);
  }, [bookingIntent]);

  const QUICK_CONTACTS = [
    { icon: Phone, label: "Call us", value: "0772 405 084", href: "tel:+256772405084" },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat instantly", href: waHref },
    { icon: Mail, label: "Email", value: "mparoguestapartments@gmail.com", href: "mailto:mparoguestapartments@gmail.com" },
  ];

  return (
    <>
      <SplitHero
        page="contact" navigate={navigate} eyebrow="Get in touch" title="Contact Us"
        subtitle="Book your stay or plan your event — we're here to help."
        slides={CONTACT_HERO_SLIDES} accent="petals" photoShape="blob"
        ctas={[
          { label: "Chat on WhatsApp", href: `https://wa.me/256763763228?text=${encodeURIComponent("Hi Mparo, I'd like to ask about...")}`, variant: "maroon" },
          { label: "Call us", href: "tel:+256772405084", variant: "gold" },
        ]}
        badge={{ icon: <Clock size={16} color={COLORS.maroon} />, title: "Fast replies", text: "Usually within a few hours" }}
      />

      <section style={{ padding: "56px 0 8px", background: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-quick-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {QUICK_CONTACTS.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.label} delay={i * 90} distance={20}>
                  <a href={c.href} target={c.href.startsWith("tel:") || c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="mparo-quick-card" style={{
                    display: "flex", alignItems: "center", gap: 14, background: COLORS.cream, borderRadius: 4,
                    padding: "18px 20px", textDecoration: "none",
                  }}>
                    <span className="mparo-quick-icon" style={{
                      width: 44, height: 44, borderRadius: "50%", background: COLORS.maroon, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center", transition: "transform .3s cubic-bezier(.34,1.56,.64,1)",
                    }}><Icon size={19} color={COLORS.white} /></span>
                    <span>
                      <span style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: COLORS.gold, letterSpacing: "0.08em", textTransform: "uppercase" }}>{c.label}</span>
                      <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: COLORS.ink, marginTop: 2 }}>{c.value}</span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 0 20px", background: COLORS.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, position: "relative" }}>
            <div className="mparo-steps-line" style={{ position: "absolute", top: 27, left: "16.5%", right: "16.5%", height: 1, background: COLORS.line, zIndex: 0 }} />
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 110} distance={22}>
                  <div className="mparo-step-item" style={{ textAlign: "center", padding: "0 12px", position: "relative", zIndex: 1 }}>
                    <div className="mparo-icon-badge" style={{ width: 54, height: 54, borderRadius: "50%", background: COLORS.cream2, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", border: `1px solid ${COLORS.cream}`, transition: "background .2s ease, transform .2s ease" }}>
                      <Icon size={22} color={COLORS.maroon} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.gold, letterSpacing: "0.1em" }}>STEP {i + 1}</span>
                    <h3 style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 8px" }}>{s.title}</h3>
                    <p style={{ fontSize: 13.5, color: "#5B5045", lineHeight: 1.6 }}>{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section id="booking-form" tabIndex={-1} style={{ padding: "56px 0 88px", background: COLORS.white, overflow: "hidden" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="mparo-contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
            <Reveal x={-40}><div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                {[
                  { key: "booking", label: "Book a stay or event" },
                  { key: "inquiry", label: "Ask a question" },
                ].map((t) => (
                  <button key={t.key} onClick={() => setActiveTab(t.key)} className={`mparo-tab${activeTab === t.key ? " mparo-active" : ""}`} style={{
                    padding: "10px 20px", fontSize: 13.5, fontWeight: 600, borderRadius: 2, cursor: "pointer",
                    border: `1px solid ${activeTab === t.key ? COLORS.maroon : COLORS.line}`,
                    background: activeTab === t.key ? COLORS.maroon : COLORS.white, color: activeTab === t.key ? COLORS.white : "#5B5045",
                  }}>{t.label}</button>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "#8A7D6A", marginBottom: 20 }}>
                {activeTab === "booking"
                  ? "Know what you want to book? Fill in the details below and we'll confirm availability."
                  : "Not ready to book, or have a question first? Send us a message and we'll get back to you."}
              </p>
              {activeTab === "booking" ? (
                <BookingFormFields key={`booking-${bookingIntent?.nonce || 0}`} selectedService={bookingIntent?.service || ""} />
              ) : (
                <InquiryFormFields key="inquiry" />
              )}
            </div></Reveal>
            <Reveal x={40} delay={100}><div>
              <div className="mparo-info-card" style={{ background: COLORS.cream, borderRadius: 6, padding: "28px 26px", marginBottom: 20 }}>
                <InfoRow icon={<Mail size={15} color={COLORS.white} />} title="Email" text="mparoguestapartments@gmail.com" />
                <InfoRow icon={<Phone size={15} color={COLORS.white} />} title="Phone" text="0772 405 084 · 0706 166 012 · 0772 473 600" />
                <InfoRow icon={<MapPin size={15} color={COLORS.white} />} title="Location" text="100 meters off Masindi Road, Opp Amagasane, Mparo, Hoima" last />
              </div>
              <div style={{ borderRadius: 6, overflow: "hidden", height: 280, border: `1px solid ${COLORS.line}` }}>
                <iframe title="Mparo Guest Apartments Hoima location map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3832.7270853975633!2d31.37921807314536!3d1.4338498361213166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1764db1121d745a3%3A0xe4525c82c1657b33!2sMPARO%20GUEST%20APARTMENTS%20HOIMA!5e0!3m2!1sen!2sug!4v1786890073239!5m2!1sen!2sug" style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
              </div>
            </div></Reveal>
          </div>
        </div>
      </section>
      <section style={{ padding: "72px 0 96px", background: COLORS.cream }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>
          <Reveal><div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.gold, display: "block", marginBottom: 12 }}>Good to know</span>
            <AnimatedHeading text="Frequently asked questions" style={{ fontSize: 30, fontWeight: 600 }} />
          </div></Reveal>
          <Reveal delay={100} distance={24}>
            <div style={{ background: COLORS.white, borderRadius: 8, padding: "8px 28px", border: `1px solid ${COLORS.line}` }}>
              {FAQS.map((f, i) => (
                <FaqItem key={f.q} faq={f} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? null : i)} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ============================== WHATSAPP BUTTON ============================== */

const WHATSAPP_NUMBER = "256763763228";
const WHATSAPP_MESSAGE = "Hi Mparo, I'd like to ask about...";

function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  const displayNumber = "0772 405 084";

  const handleClick = () => {
    // Best-effort: also copy the number to the clipboard so there's always a
    // visible, working result even if this preview's sandbox blocks opening
    // a new tab (a real deployed site won't have that restriction).
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(displayNumber).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }).catch(() => {});
    }
  };

  return (
    <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 60, display: "flex", alignItems: "center", gap: 10 }}>
      {(hovered || copied) && (
        <span style={{
          background: COLORS.maroonDark, color: COLORS.white, fontSize: 13, fontWeight: 600,
          padding: "9px 14px", borderRadius: 6, whiteSpace: "nowrap",
        }}>{copied ? `Number copied — ${displayNumber}` : "Chat with us on WhatsApp"}</span>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat with Mparo on WhatsApp"
        style={{
          width: 58, height: 58, borderRadius: "50%", background: "#25D366",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "3px solid rgba(255,255,255,0.6)", flexShrink: 0,
          transform: hovered ? "translateY(-3px) scale(1.05)" : "none", transition: "transform .2s ease",
          animation: hovered ? "none" : "waPulse 2.6s ease-out infinite, floatY 3.4s ease-in-out infinite",
        }}
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <path d="M16.02 4C9.4 4 4 9.37 4 15.98c0 2.1.55 4.15 1.6 5.96L4 28l6.24-1.57a12.1 12.1 0 0 0 5.78 1.47h.01c6.62 0 12.02-5.37 12.02-11.98C28.05 9.37 22.65 4 16.02 4Zm0 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.93.99-3.58-.24-.37a9.83 9.83 0 0 1-1.53-5.31c0-5.45 4.46-9.88 9.92-9.88 2.65 0 5.13 1.03 7.01 2.9a9.79 9.79 0 0 1 2.9 6.98c0 5.45-4.46 9.92-9.93 9.92Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" fill="white" />
        </svg>
      </a>
    </div>
  );
}

/* ============================== APP ============================== */

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      setPct(scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 200, background: "transparent" }}>
      <div style={{
        height: "100%", width: `${pct}%`,
        background: `linear-gradient(90deg, ${COLORS.maroon}, ${COLORS.gold})`,
        transition: "width .1s linear",
      }} />
    </div>
  );
}

const PAGE_KEYS = ["home", "services", "gallery", "about", "contact"];

function pageFromHash() {
  const key = window.location.hash.replace(/^#/, "").split(/[/?]/)[0];
  return PAGE_KEYS.includes(key) ? key : "home";
}

export default function App() {
  const [page, setPage] = useState(() => pageFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState(null);
  const [bookingIntent, setBookingIntent] = useState({ tab: "booking", service: "", nonce: 0 });

  const navigate = (key, anchor = null, options = null) => {
    setPage(key);
    setMenuOpen(false);
    setScrollTarget(anchor);
    if (key === "contact") {
      setBookingIntent({
        tab: options?.tab || "booking",
        service: options?.service || "",
        nonce: Date.now(),
      });
    }
    const nextHash = key === "home" ? "" : `#${key}`;
    if (window.location.hash !== nextHash) {
      if (nextHash) window.location.hash = key;
      else window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
    if (!anchor) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  };

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!scrollTarget) return;
    const t = setTimeout(() => {
      const el = document.getElementById(scrollTarget);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setScrollTarget(null);
    }, 480);
    return () => clearTimeout(t);
  }, [page, scrollTarget]);

  return (
    <div className="mparo-root">
      <GlobalStyle />
      <ScrollProgress />
      <Header page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {page === "home" && <PageTransition pageKey="home"><HomePage navigate={navigate} /></PageTransition>}
      {page === "services" && <PageTransition pageKey="services"><ServicesPage navigate={navigate} /></PageTransition>}
      {page === "gallery" && <PageTransition pageKey="gallery"><GalleryPage navigate={navigate} /></PageTransition>}
      {page === "about" && <PageTransition pageKey="about"><AboutPage navigate={navigate} /></PageTransition>}
      {page === "contact" && <PageTransition pageKey="contact"><ContactPage navigate={navigate} bookingIntent={bookingIntent} /></PageTransition>}
      <Footer navigate={navigate} />
      <WhatsAppButton />
    </div>
  );
}

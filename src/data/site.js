/* Business details used by the header, contact section and footer. */

export const BUSINESS = {
  name: "Srivatsasa & Koundinya Caterers",
  shortName: "SKC Caterers",
  tagline: "100% Pure Vegetarian",
  since: 1989,
  phones: [
    { display: "+91 98665 25102", href: "tel:+919866525102" },
    { display: "+91 93900 15302", href: "tel:+919390015302" },
  ],
  email: "pujyasri1989cya@gmail.com",
  address:
    "Padmavathi Nagar Bank Colony, Plot No 115, Vanasthalipuram Rd, Hyderabad, Telangana 500070",
  mapsLink: "https://www.google.com/maps?q=17.3201111,78.5798334",
  mapsEmbed: "https://www.google.com/maps?q=17.320647,78.580989&z=17&output=embed",
  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "9:00 AM – 6:00 PM" },
  ],
};

export const SOCIALS = [
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/17aTz1EQY4/",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/srivatsasakoundinyacaterers?igsh=ZG11MnFlYWlpYjNk",
  },
  {
    key: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@rajendraprasadtelidevara8770?si=Yj4j68y3xfDfD7kq",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/919866525102",
  },
];

import { scrollToTarget } from "../utils/useCinema.js";

/* Scroll to a home-page section; if we're on another route, go home first. */
export const scrollToSection = (id, { navigate, pathname }) => {
  const go = () => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector(".hdr")?.offsetHeight || 0;
    scrollToTarget(el, -header);
  };
  if (pathname === "/") {
    go();
  } else {
    navigate("/");
    setTimeout(go, 450);
  }
};

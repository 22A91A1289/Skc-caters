import React, { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import useMenuData from "../utils/useMenuData.js";
import { optimizeImage } from "../utils/cache.js";
import { MENUS, categoriesFor } from "../data/menus.js";
import { PACKAGE_MENUS, EXTRA_MENUS, pickLabel } from "../data/menuCatalog.js";
import { BUSINESS } from "../data/site.js";
import { submitBooking } from "../api/booking.js";
import { scrollToTarget } from "../utils/useCinema.js";
import { CheckIcon, ArrowRightIcon, PhoneIcon, WhatsappIcon, StarIcon } from "./ui/Icons.jsx";
import "./Booking.css";

const EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Reception",
  "Housewarming",
  "Birthday",
  "Upanayanam",
  "Puja / Vratham",
  "Corporate Event",
  "Get-together",
  "Other",
];
const MEAL_TIMES = ["Breakfast", "Lunch", "Dinner", "Evening Snacks"];

const EMPTY_DETAILS = {
  eventType: "",
  eventDate: "",
  mealTime: "Lunch",
  guests: "",
  venue: "",
  city: "Hyderabad",
  name: "",
  phone: "",
  email: "",
  notes: "",
  website: "", // honeypot, hidden from people
};

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split("T")[0];
};

/* Same checks the server runs, so most mistakes are caught before sending */
const validate = (d, dishCount) => {
  const e = {};
  if (!d.eventType) e.eventType = "Please choose the occasion";
  if (!d.eventDate || d.eventDate < todayISO()) e.eventDate = "Please choose a date from today onwards";
  const g = Number(d.guests);
  if (!Number.isInteger(g) || g < 10 || g > 10000) e.guests = "Guests must be between 10 and 10,000";
  if (d.venue.trim().length < 3) e.venue = "Please enter the venue or area";
  if (d.name.trim().length < 2) e.name = "Please enter your name";
  const digits = d.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Please enter a valid 10-digit mobile number";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Please enter a valid email";
  if (dishCount === 0) e.dishes = "Please pick your dishes, or tell us what you would like in the notes";
  return e;
};

const Field = ({ label, error, children, hint, full }) => (
  <label className={`bk-field ${full ? "bk-field--full" : ""} ${error ? "has-error" : ""}`}>
    <span className="bk-field__label">{label}</span>
    {children}
    {error ? <span className="bk-field__error">{error}</span> : hint ? <span className="bk-field__hint">{hint}</span> : null}
  </label>
);

/* One collapsible menu section with its dish chips */
function DishSection({ section, chosen, open, onOpen, onToggle, full }) {
  const count = chosen.length;
  const complete = section.pick != null && count >= section.pick;
  return (
    <div className={`bk-sec ${open ? "is-open" : ""} ${complete ? "is-complete" : ""}`}>
      <button type="button" className="bk-sec__head" aria-expanded={open} onClick={onOpen}>
        <span className="bk-sec__title">
          <strong>{section.title}</strong>
          <small>{pickLabel(section.pick)}</small>
        </span>
        <span className="bk-sec__picked">{count > 0 ? chosen.join(", ") : ""}</span>
        <span className={`bk-sec__badge ${count ? "has-count" : ""}`}>
          {complete ? <CheckIcon /> : section.pick != null ? `${count}/${section.pick}` : count || "+"}
        </span>
      </button>
      {open && (
        <div className="bk-sec__body">
          {full && <p className="bk-sec__hint">You have chosen {section.pick}. Tap a selected dish to remove it and pick another.</p>}
          <div className="bk-chips">
            {section.items.map((name) => {
              const on = chosen.includes(name);
              const locked = !on && full;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={on}
                  aria-disabled={locked}
                  className={`bk-chip ${on ? "is-on" : ""} ${locked ? "is-locked" : ""}`}
                  onClick={() => onToggle(name)}
                >
                  {on && <CheckIcon />} {name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const EXTRA_SECTIONS = EXTRA_MENUS.flatMap((g) => g.sections);

/* Keep only choices that exist (and fit the limit) in the given package */
const fitToPackage = (picks, pkgKey) => {
  const next = {};
  PACKAGE_MENUS[pkgKey].sections.forEach((s) => {
    const kept = (picks[s.id] || []).filter((n) => s.items.includes(n));
    if (kept.length) next[s.id] = kept.slice(0, s.pick ?? kept.length);
  });
  EXTRA_SECTIONS.forEach((s) => {
    if (picks[s.id]?.length) next[s.id] = picks[s.id];
  });
  return next;
};

export default function Booking() {
  const [params] = useSearchParams();
  const initialPkg = MENUS[params.get("package")] ? params.get("package") : "standard";
  const menu = useMenuData();

  const [pkg, setPkg] = useState(initialPkg);
  const [picks, setPicks] = useState({});
  const [openId, setOpenId] = useState(PACKAGE_MENUS[initialPkg].sections[0].id);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(null);
  const formRef = useRef(null);

  const mainSections = PACKAGE_MENUS[pkg].sections;
  const selections = [...mainSections, ...EXTRA_SECTIONS]
    .filter((s) => picks[s.id]?.length)
    .map((s) => ({ category: s.title, items: picks[s.id] }));
  const totalPicked = selections.reduce((n, s) => n + s.items.length, 0);
  const mainDone = mainSections.filter((s) => (picks[s.id]?.length || 0) >= s.pick).length;

  const choosePackage = (key) => {
    setPkg(key);
    setPicks((p) => fitToPackage(p, key));
    setOpenId(PACKAGE_MENUS[key].sections[0].id);
  };

  const toggleDish = (section, name) => {
    if (errors.dishes) setErrors((er) => ({ ...er, dishes: undefined }));
    const current = picks[section.id] || [];
    let nextList;
    if (current.includes(name)) nextList = current.filter((n) => n !== name);
    else if (section.pick === 1) nextList = [name]; // single choice: just swap
    else if (section.pick != null && current.length >= section.pick) return; // already full
    else nextList = [...current, name];

    setPicks((p) => ({ ...p, [section.id]: nextList }));

    // Course just filled up: open the next course that still needs choosing
    if (section.pick != null && nextList.length >= section.pick && !current.includes(name)) {
      const idx = mainSections.findIndex((s) => s.id === section.id);
      if (idx >= 0) {
        const next = mainSections.slice(idx + 1).find((s) => (picks[s.id]?.length || 0) < s.pick);
        setTimeout(() => setOpenId(next ? next.id : null), 300);
      }
    }
  };

  const update = (e) => {
    const { name, value } = e.target;
    setDetails((d) => ({ ...d, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setServerError("");

    const found = validate(details, totalPicked + (details.notes.trim() ? 1 : 0));
    setErrors(found);
    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector(".has-error, .bk-dishes-error");
      if (first) scrollToTarget(first, -window.innerHeight / 3);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitBooking({
        ...details,
        guests: Number(details.guests),
        menuPackage: MENUS[pkg].label,
        selections,
        dishes: selections.flatMap((s) => s.items),
        source: "skconline.in",
      });
      setDone({ number: res.bookingNumber, ...details, pkg: MENUS[pkg].label, count: totalPicked });
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    } catch (err) {
      setErrors(err.fields || {});
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) return <BookingDone booking={done} />;

  const pkgInfo = MENUS[pkg];
  const prettyDate = details.eventDate
    ? new Date(`${details.eventDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";

  const renderSection = (s) => {
    const chosen = picks[s.id] || [];
    return (
      <DishSection
        key={s.id}
        section={s}
        chosen={chosen}
        open={openId === s.id}
        full={s.pick != null && s.pick > 1 && chosen.length >= s.pick}
        onOpen={() => setOpenId((o) => (o === s.id ? null : s.id))}
        onToggle={(name) => toggleDish(s, name)}
      />
    );
  };

  return (
    <section className="bk">
      <div className="bk-hero">
        <div className="wrap">
          <span className="bk-hero__kicker">Book your feast</span>
          <h1 className="bk-hero__title">
            Build your menu. <em>We'll handle the rest.</em>
          </h1>
          <p className="bk-hero__lead">
            Pick a package, choose the dishes you love and tell us about your event.
            Our team will call you to confirm the menu and price. No payment needed now.
          </p>
        </div>
      </div>

      <form ref={formRef} className="wrap bk-layout" onSubmit={handleSubmit} noValidate>
        <div className="bk-main">
          {/* Step 1 — package */}
          <div className="bk-step">
            <h2 className="bk-step__title"><span>1</span> Choose a menu package</h2>
            <div className="bk-packages" role="radiogroup" aria-label="Menu package">
              {Object.entries(MENUS).map(([key, m]) => {
                const cover = categoriesFor(menu, key)[0]?.image;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={pkg === key}
                    className={`bk-package ${pkg === key ? "is-active" : ""}`}
                    onClick={() => choosePackage(key)}
                  >
                    {cover && <img src={optimizeImage(cover, 500)} alt="" loading="lazy" />}
                    <span className="bk-package__body">
                      <strong>{m.label}</strong>
                      <span>{m.blurb}</span>
                    </span>
                    <span className="bk-package__tick"><CheckIcon /></span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 — main meal from the package */}
          <div className="bk-step">
            <div className="bk-step__row">
              <h2 className="bk-step__title"><span>2</span> Build your {pkgInfo.label} menu</h2>
              <span className="bk-progress">{mainDone} of {mainSections.length} courses chosen</span>
            </div>
            <p className="bk-step__lead">
              Open each course and pick your favourites, just like the printed menu.
            </p>
            {errors.dishes && <p className="bk-dishes-error">{errors.dishes}</p>}

            <div className="bk-secs">{mainSections.map(renderSection)}</div>

            <div className="bk-included">
              <h3><StarIcon /> Included with every {pkgInfo.label} meal</h3>
              <ul>
                {PACKAGE_MENUS[pkg].included.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </div>

          {/* Step 3 — optional extras */}
          <div className="bk-step">
            <h2 className="bk-step__title"><span>3</span> Add breakfast, snacks or saare <small>(optional)</small></h2>
            <p className="bk-step__lead">Planning more than one meal, or sending guests home with sweets? Add them here.</p>
            {EXTRA_MENUS.map((g) => (
              <div key={g.id} className="bk-extra">
                <h3 className="bk-extra__title">{g.title}</h3>
                {g.note && <p className="bk-extra__note">{g.note}</p>}
                <div className="bk-secs">{g.sections.map(renderSection)}</div>
              </div>
            ))}
          </div>

          {/* Step 4 — event + contact */}
          <div className="bk-step">
            <h2 className="bk-step__title"><span>4</span> Your event &amp; contact details</h2>
            <div className="bk-grid">
              <Field label="Occasion *" error={errors.eventType}>
                <select name="eventType" value={details.eventType} onChange={update}>
                  <option value="">Choose…</option>
                  {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Event date *" error={errors.eventDate}>
                <input type="date" name="eventDate" min={todayISO()} value={details.eventDate} onChange={update} />
              </Field>
              <Field label="Meal *" error={errors.mealTime}>
                <select name="mealTime" value={details.mealTime} onChange={update}>
                  {MEAL_TIMES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Number of guests *" error={errors.guests}>
                <input type="number" inputMode="numeric" name="guests" min="10" max="10000" placeholder="e.g. 250" value={details.guests} onChange={update} />
              </Field>
              <Field label="Venue / area *" error={errors.venue}>
                <input name="venue" placeholder="Function hall name or area" value={details.venue} onChange={update} autoComplete="street-address" />
              </Field>
              <Field label="City" error={errors.city}>
                <input name="city" value={details.city} onChange={update} autoComplete="address-level2" />
              </Field>
              <Field label="Your name *" error={errors.name}>
                <input name="name" placeholder="Full name" value={details.name} onChange={update} autoComplete="name" />
              </Field>
              <Field label="Mobile number *" error={errors.phone} hint="We'll call you on this number">
                <input type="tel" inputMode="tel" name="phone" placeholder="98765 43210" value={details.phone} onChange={update} autoComplete="tel" />
              </Field>
              <Field label="Email (optional)" error={errors.email} full>
                <input type="email" name="email" placeholder="you@example.com" value={details.email} onChange={update} autoComplete="email" />
              </Field>
              <Field label="Anything else? (optional)" error={errors.notes} full>
                <textarea name="notes" rows="3" placeholder="Dishes not in the list, timings, live counters, dietary needs…" value={details.notes} onChange={update} />
              </Field>
              {/* Honeypot: hidden from people, bots tend to fill it */}
              <input className="bk-hp" tabIndex={-1} autoComplete="off" name="website" value={details.website} onChange={update} aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="bk-summary" aria-label="Booking summary">
          <h2>Your booking</h2>
          <dl>
            <div><dt>Package</dt><dd>{pkgInfo.label}</dd></div>
            <div><dt>Dishes</dt><dd>{totalPicked} selected</dd></div>
            <div><dt>Date</dt><dd>{prettyDate}</dd></div>
            <div><dt>Guests</dt><dd>{details.guests || "—"}</dd></div>
          </dl>
          {selections.length > 0 && (
            <ul className="bk-summary__groups">
              {selections.map((g) => (
                <li key={g.category}>
                  <span>{g.category}</span>
                  {g.items.join(", ")}
                </li>
              ))}
            </ul>
          )}
          {serverError && <p className="bk-summary__error" role="alert">{serverError}</p>}
          <button type="submit" className="btn btn--gold btn--shine bk-submit" disabled={submitting}>
            {submitting ? (<><span className="bk-spinner" /> Sending your booking…</>) : (<>Request Booking <ArrowRightIcon /></>)}
          </button>
          <p className="bk-summary__small">
            No payment now. We'll call you within a few hours to confirm.
          </p>
          <a className="bk-summary__call" href={BUSINESS.phones[0].href}>
            <PhoneIcon /> Prefer to talk? {BUSINESS.phones[0].display}
          </a>
        </aside>
      </form>
    </section>
  );
}

function BookingDone({ booking }) {
  const date = new Date(`${booking.eventDate}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const waText = encodeURIComponent(
    `Hi SKC Caterers, I just requested a booking${booking.number ? ` (${booking.number})` : ""} ` +
      `for a ${booking.eventType} on ${date}, ${booking.guests} guests, ${booking.pkg} menu.`
  );

  return (
    <section className="bk bk--done">
      <div className="wrap bk-done">
        <span className="bk-done__icon"><CheckIcon /></span>
        <h1>Thank you, {booking.name.split(" ")[0]}!</h1>
        <p className="bk-done__lead">Your booking request has reached our kitchen.</p>
        {booking.number && (
          <p className="bk-done__number">
            Booking number <strong>{booking.number}</strong>
          </p>
        )}
        <dl className="bk-done__facts">
          <div><dt>Occasion</dt><dd>{booking.eventType}</dd></div>
          <div><dt>Date</dt><dd>{date} · {booking.mealTime}</dd></div>
          <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
          <div><dt>Menu</dt><dd>{booking.pkg} · {booking.count} dishes</dd></div>
        </dl>
        <p className="bk-done__next">
          Our team will call you on <strong>{booking.phone}</strong> within a few hours to
          confirm the menu and share the price.
        </p>
        <div className="bk-done__ctas">
          <a className="btn btn--gold" href={`https://wa.me/919866525102?text=${waText}`} target="_blank" rel="noreferrer">
            <WhatsappIcon /> Message us on WhatsApp
          </a>
          <Link className="btn btn--outline" to="/">Back to home</Link>
        </div>
      </div>
    </section>
  );
}

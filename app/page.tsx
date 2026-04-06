"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type Dispatch,
  type FormEvent,
  type MouseEvent,
  type SetStateAction,
  useEffect,
  useRef,
  useState
} from "react";

const phoneNumber = "8073466944";
const whatsappNumber = "918073466944";
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Namaste AstroVasudev Ji, I want a consultation."
)}`;

const navLinks = [
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "videos", label: "Videos" },
  { id: "contact", label: "Contact" }
];

const astrologerGallery = {
  hero: "/services/personal-consultation.png",
  about: "/services/personal-consultation.png",
  love: "/services/love-marriage.png",
  career: "/services/career-job.png",
  finance: "/services/business-finance.png",
  matching: "/services/horoscope-matching.png",
  dosha: "/services/dosha-remedies.png",
  personal: "/services/personal-consultation.png"
};

const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

const stellarPoints = Array.from({ length: 72 }, (_, index) => ({
  left: `${(index * 17) % 100}%`,
  top: `${(index * 29 + 7) % 100}%`,
  size: `${1 + (index % 3)}px`,
  delay: `${(index % 9) * 0.35}s`,
  duration: `${4 + (index % 5)}s`
}));

const shootingStars = Array.from({ length: 6 }, (_, index) => ({
  left: `${14 + index * 13}%`,
  top: `${12 + ((index * 11) % 36)}%`,
  delay: `${index * 2.2}s`
}));

const trustPoints = [
  "15+ years of experience",
  "10,000+ private consultations",
  "Confidential guidance with remedies",
  "Call, WhatsApp, and follow-up support"
];

const services = [
  {
    id: "love",
    title: "Love and Marriage Problems",
    badge: "Heart alignment",
    image: astrologerGallery.love,
    copy:
      "Get direction for delayed marriage, compatibility questions, misunderstandings, family resistance, and relationship healing through Vedic guidance.",
    bullets: ["Compatibility readings", "Marriage timing guidance", "Conflict resolution remedies"],
    detailTitle: "Bring peace back into your relationships",
    detailCopy:
      "This path focuses on emotional clarity, karmic compatibility, marriage timing, and the right remedies for smoother personal relationships."
  },
  {
    id: "career",
    title: "Career and Job Problems",
    badge: "Career energy",
    image: astrologerGallery.career,
    copy:
      "Understand obstacles in your career path, job change timing, professional growth, and how to regain momentum with personalized consultation.",
    bullets: ["Job and promotion timing", "Career growth readings", "Obstacle-clearing remedies"],
    detailTitle: "Move your career with confidence",
    detailCopy:
      "We focus on job blocks, timing, work stress, growth opportunities, and practical remedies that support stability and progress."
  },
  {
    id: "finance",
    title: "Business and Financial Problems",
    badge: "Prosperity flow",
    image: astrologerGallery.finance,
    copy:
      "Consult for cash flow pressure, delayed growth, business instability, and wealth attraction with remedies tailored to your chart and goals.",
    bullets: ["Business block diagnosis", "Finance and wealth timing", "Prosperity-focused remedies"],
    detailTitle: "Strengthen money, business, and momentum",
    detailCopy:
      "This route is designed for financial pressure, business disputes, delayed expansion, and restoring strong prosperity energy."
  },
  {
    id: "matching",
    title: "Horoscope Matching",
    badge: "Kundali milan",
    image: astrologerGallery.matching,
    copy:
      "Check compatibility before marriage with deeper analysis for guna milan, lifestyle harmony, family alignment, and long-term emotional balance.",
    bullets: ["Detailed kundali analysis", "Marriage compatibility check", "Family harmony support"],
    detailTitle: "Choose marriage timing with clarity",
    detailCopy:
      "We go beyond surface matching and look at compatibility, emotional balance, family peace, and the best time to move forward."
  },
  {
    id: "dosha",
    title: "Dosha and Remedies",
    badge: "Planetary balance",
    image: astrologerGallery.dosha,
    copy:
      "Identify and balance doshas such as Mangal, Kaal Sarp, and Shani-related influences with remedies chosen for your individual birth chart.",
    bullets: ["Dosha identification", "Ritual and mantra guidance", "Step-by-step remedy plans"],
    detailTitle: "Neutralize difficult planetary patterns",
    detailCopy:
      "This consultation is focused on doshas, recurring blocks, spiritual imbalance, and the remedies that can reduce their impact."
  },
  {
    id: "personal",
    title: "Personal Astrology Consultation",
    badge: "Complete reading",
    image: astrologerGallery.personal,
    copy:
      "Receive guidance across health, family, relationships, career, and spiritual growth through a complete personal Vedic astrology consultation.",
    bullets: ["Personal life reading", "Accurate prediction guidance", "Private phone consultation"],
    detailTitle: "Get a full life reading with practical guidance",
    detailCopy:
      "A complete consultation for people who want one focused session covering their key life concerns, opportunities, and remedies."
  }
];

const journeySteps = [
  {
    label: "01",
    title: "Share your concern",
    copy: "Fill the form with your problem type, contact details, and the situation you want guidance on."
  },
  {
    label: "02",
    title: "Receive a prompt callback",
    copy: "Our team reaches out for a consultation call and helps you move to the right service path."
  },
  {
    label: "03",
    title: "Get your reading and remedies",
    copy: "You receive focused astrological insight, timing guidance, and suggested corrective steps."
  },
  {
    label: "04",
    title: "Continue with support",
    copy: "Stay connected through follow-up guidance, call support, and WhatsApp-based coordination."
  }
];

const videoCards = [
  {
    id: "KzEnMydIvFE",
    title: "Understanding Your Birth Chart",
    thumbnail: youtubeThumb("KzEnMydIvFE"),
    copy: "A foundational video to help visitors connect with the value of Vedic astrology."
  },
  {
    id: "YfSqwh9Jb7w",
    title: "Remedies for Mangal Dosha",
    thumbnail: youtubeThumb("YfSqwh9Jb7w"),
    copy: "A practical talk that supports the remedies and dosha consultation offer."
  },
  {
    id: "VBgW7Cyd1zg",
    title: "Career Guidance Through Astrology",
    thumbnail: youtubeThumb("VBgW7Cyd1zg"),
    copy: "A strong video for visitors dealing with uncertainty around career and timing."
  }
];

const contactCards = [
  {
    title: "Phone",
    value: phoneNumber,
    href: `tel:${phoneNumber}`,
    copy: "Call directly for immediate consultation support."
  },
  {
    title: "Email",
    value: "contact@astrovasudev.in",
    href: "mailto:contact@astrovasudev.in",
    copy: "Share details if you want a written follow-up before the call."
  },
  {
    title: "Address",
    value: "Ground Floor, 77, 5th Main, 60FT Road, Bangalore - 560091",
    href: "https://maps.google.com/?q=Ground+Floor,+77,+5th+Main,+60FT+Road,+Bangalore+560091",
    copy: "Visit by appointment for direct in-person guidance."
  }
];

type LeadState = "idle" | "loading" | "success" | "error";
type LeadFeedback = { state: LeadState; message: string };

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M6.7 10.8a15.1 15.1 0 0 0 6.5 6.5l2.2-2.2a1 1 0 0 1 1-.24c1.08.36 2.25.56 3.46.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.73 21 3 13.27 3 4a1 1 0 0 1 1-1h3.58a1 1 0 0 1 1 1c0 1.21.2 2.38.56 3.46a1 1 0 0 1-.24 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 3a8.9 8.9 0 0 0-7.73 13.29L3 21l4.87-1.22A9 9 0 1 0 12 3Zm4.84 12.58c-.2.55-1.18 1.06-1.64 1.1-.42.03-.95.05-1.53-.14-.35-.12-.81-.27-1.4-.52-2.45-1.06-4.04-3.53-4.16-3.69-.12-.16-.99-1.3-.99-2.47 0-1.18.62-1.76.84-2 .22-.24.48-.3.64-.3.16 0 .32 0 .46.01.15.01.35-.06.55.42.2.48.69 1.66.75 1.78.06.12.1.27.02.43-.08.16-.12.26-.24.4-.12.14-.26.31-.37.42-.12.12-.25.25-.1.5.15.24.66 1.09 1.42 1.76.98.88 1.81 1.15 2.06 1.28.24.12.38.1.52-.06.14-.16.59-.69.74-.92.16-.24.32-.2.55-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.13Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M4 5h16a2 2 0 0 1 2 2v.45l-10 6.2-10-6.2V7a2 2 0 0 1 2-2Zm18 5.8V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.2l9.47 5.88a1 1 0 0 0 1.06 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path d="M8 6.5v11l9-5.5Z" fill="currentColor" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        d="m12 2.5 2.86 5.8 6.4.93-4.63 4.51 1.1 6.37L12 17.1l-5.73 3.01 1.1-6.37L2.74 9.23l6.4-.93L12 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path d="M9.35 16.2 4.8 11.66l1.4-1.42 3.15 3.15 8.45-8.44 1.4 1.41Z" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  const cosmicRef = useRef<HTMLDivElement>(null);
  const [activeServiceId, setActiveServiceId] = useState(services[0].id);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeServiceFormId, setActiveServiceFormId] = useState<string | null>(null);
  const [heroLeadFeedback, setHeroLeadFeedback] = useState<LeadFeedback>({
    state: "idle",
    message: ""
  });
  const [serviceLeadFeedback, setServiceLeadFeedback] = useState<LeadFeedback>({
    state: "idle",
    message: ""
  });

  const activeService = services.find((service) => service.id === activeServiceId) ?? services[0];
  const activeServiceForm =
    services.find((service) => service.id === activeServiceFormId) ?? null;

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const container = cosmicRef.current;
      if (!container) return;

      container.style.setProperty("--pointer-x", `${(event.clientX / window.innerWidth) * 100}%`);
      container.style.setProperty("--pointer-y", `${(event.clientY / window.innerHeight) * 100}%`);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    if (activeVideoId || activeServiceForm) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [activeServiceForm, activeVideoId]);

  const updateLeadFeedback = (
    setFeedback: Dispatch<SetStateAction<LeadFeedback>>,
    state: LeadState,
    message: string
  ) => {
    setFeedback({ state, message });
  };

  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateY = ((x / bounds.width) - 0.5) * 16;
    const rotateX = (0.5 - y / bounds.height) * 16;

    element.style.setProperty("--rotate-x", `${rotateX.toFixed(2)}deg`);
    element.style.setProperty("--rotate-y", `${rotateY.toFixed(2)}deg`);
  };

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  };

  const submitLead = async (
    form: HTMLFormElement,
    setFeedback: Dispatch<SetStateAction<LeadFeedback>>
  ) => {
    const formData = new FormData(form);
    const honeypot = String(formData.get("website") ?? "").trim();

    if (honeypot) {
      updateLeadFeedback(setFeedback, "success", "Your request has been received.");
      form.reset();
      return true;
    }

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      problemType: String(formData.get("problemType") ?? "").trim(),
      preferredContact: String(formData.get("preferredContact") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      source: String(formData.get("source") ?? "astrovasudev-landing").trim(),
      pagePath: window.location.pathname
    };

    try {
      updateLeadFeedback(setFeedback, "loading", "");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.error ?? "Could not send your consultation request.");
      }

      updateLeadFeedback(
        setFeedback,
        "success",
        result?.message ?? "Consultation request sent successfully."
      );
      form.reset();
      return true;
    } catch (error) {
      updateLeadFeedback(
        setFeedback,
        "error",
        error instanceof Error ? error.message : "Could not send your consultation request."
      );
      return false;
    }
  };

  const handleHeroSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitLead(event.currentTarget, setHeroLeadFeedback);
  };

  const handleServiceSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitLead(event.currentTarget, setServiceLeadFeedback);
  };

  const openServiceForm = (serviceId: string) => {
    setActiveServiceId(serviceId);
    setActiveServiceFormId(serviceId);
    updateLeadFeedback(setServiceLeadFeedback, "idle", "");
  };

  const closeServiceForm = () => {
    setActiveServiceFormId(null);
    updateLeadFeedback(setServiceLeadFeedback, "idle", "");
  };

  return (
    <main ref={cosmicRef} className="cosmic-page">
      <section className="relative overflow-hidden">
        <div className="aurora-layer" aria-hidden="true" />
        <div className="starfield" aria-hidden="true">
          {stellarPoints.map((star, index) => (
            <span
              key={`${star.left}-${star.top}-${index}`}
              className="star"
              style={
                {
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  "--delay": star.delay,
                  "--duration": star.duration
                } as CSSProperties
              }
            />
          ))}
          {shootingStars.map((meteor, index) => (
            <span
              key={`${meteor.left}-${meteor.top}-${index}`}
              className="shooting-star"
              style={{ left: meteor.left, top: meteor.top, "--delay": meteor.delay } as CSSProperties}
            />
          ))}
        </div>

        <div className="section-shell relative z-10 min-h-screen pb-16 pt-6 sm:pb-20 sm:pt-8">
          <header className="top-nav flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-[rgba(214,173,61,0.35)] bg-[rgba(255,255,255,0.06)] p-2">
                <Image src="/astro-mark.svg" alt="AstroVasudev" width={34} height={34} priority />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white">AstroVasudev</p>
                <p className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.55)]">
                  Trusted Vedic Astrology
                </p>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-[rgba(255,255,255,0.72)] lg:flex">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="transition hover:text-[#f6d56a]">
                  {link.label}
                </a>
              ))}
            </nav>

            <a href={`tel:${phoneNumber}`} className="cosmic-button hidden sm:inline-flex">
              Call {phoneNumber}
            </a>
          </header>

          <div className="grid gap-10 pb-10 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-20">
            <div className="relative">
              <span className="section-badge">
                <StarIcon />
                Trusted Vedic astrology consultations
              </span>
              <h1 className="mt-8 max-w-[12ch] font-display text-5xl leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                Transform your path with a living cosmic experience.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[rgba(255,255,255,0.78)]">
                A richer AstroVasudev website built around immersive galaxies, interactive energy cards,
                animated cosmic visuals, and a fast consultation flow that feels alive from the first scroll.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href={`tel:${phoneNumber}`} className="cosmic-button">
                  <PhoneIcon />
                  Call Now
                </a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="whatsapp-button">
                  <WhatsAppIcon />
                  WhatsApp Now
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {trustPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-[rgba(255,255,255,0.82)] backdrop-blur-sm"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(214,173,61,0.16)] text-[#f6d56a]">
                      <CheckIcon />
                    </span>
                    {point}
                  </div>
                ))}
              </div>

            </div>

            <div className="relative">
              <div className="orbital-stage hidden lg:block" aria-hidden="true">
                <div className="orbital-glow" />
                <div className="orbital-core">
                  <div className="orbital-photo-frame">
                    <img
                      src={astrologerGallery.hero}
                      alt="AstroVasudev astrologer portrait"
                      className="orbital-photo-image"
                      loading="eager"
                    />
                    <div className="orbital-photo-overlay">
                      <p className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.55)]">
                        spiritual guide
                      </p>
                      <p className="mt-2 font-display text-3xl text-white">AstroVasudev</p>
                    </div>
                  </div>
                </div>
                <div className="orbit-line orbit-line-one">
                  <div className="orbit-node">Love</div>
                </div>
                <div className="orbit-line orbit-line-two">
                  <div className="orbit-node">Career</div>
                </div>
                <div className="orbit-line orbit-line-three">
                  <div className="orbit-node">Prosperity</div>
                </div>
              </div>

              <div className="form-shell relative z-10 ml-auto max-w-xl rounded-[30px] p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.48)]">
                      get free consultation
                    </p>
                    <h2 className="mt-3 font-display text-4xl text-white">Start your reading</h2>
                  </div>
                  <span className="hidden rounded-full border border-[rgba(214,173,61,0.22)] bg-[rgba(214,173,61,0.08)] px-3 py-2 text-xs uppercase tracking-[0.22em] text-[#f6d56a] sm:inline-flex">
                    private and confidential
                  </span>
                </div>

                <p className="text-sm leading-7 text-[rgba(255,255,255,0.74)]">
                  Fill in your details and our team will call you back. All valid leads can be posted
                  directly into your Google Sheet workflow.
                </p>

                <form onSubmit={handleHeroSubmit} className="mt-6 grid gap-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />
                  <input type="hidden" name="source" value="astrovasudev-hero-form" />

                  <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Full Name
                    <input name="name" required className="form-field-dark" placeholder="Enter your full name" />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
                    <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                      Mobile Number
                      <input
                        name="phone"
                        required
                        inputMode="numeric"
                        className="form-field-dark"
                        placeholder="Enter your 10-digit mobile number"
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                      Email
                      <input
                        type="email"
                        name="email"
                        className="form-field-dark"
                        placeholder="Optional email address"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
                    <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                      Problem Type
                      <select name="problemType" required defaultValue="" className="form-field-dark">
                        <option value="" disabled>
                          Select your concern
                        </option>
                        {services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                      Preferred Contact
                      <select name="preferredContact" defaultValue="Call" className="form-field-dark">
                        <option value="Call">Call</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Either">Either</option>
                      </select>
                    </label>
                  </div>

                  <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Tell us more
                    <textarea
                      name="message"
                      className="form-field-dark min-h-32 resize-y"
                      placeholder="Share your concern, timing, or what kind of guidance you need."
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={heroLeadFeedback.state === "loading"}
                    className="submit-button"
                  >
                    {heroLeadFeedback.state === "loading" ? "Sending..." : "Get Instant Consultation"}
                  </button>

                  <p
                    aria-live="polite"
                    className={`text-sm ${
                      heroLeadFeedback.state === "error"
                        ? "text-[#ff9e99]"
                        : "text-[rgba(255,255,255,0.72)]"
                    }`}
                  >
                    {heroLeadFeedback.message ||
                      "Consultation requests are ready to flow into your configured Google Sheet."}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative bg-[#f6f0e8] py-20 text-[#201729]">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-light">Our cosmic services</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl">
              Explore an interactive universe of life guidance.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5f5570]">
              Instead of static service cards, the site now invites visitors to hover, tilt, and explore
              each problem area like a playable path through the AstroVasudev consultation world.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => openServiceForm(service.id)}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                className={`tilt-surface text-left ${activeService.id === service.id ? "ring-2 ring-[#d6ad3d]" : ""}`}
              >
                <article className="light-card flex h-full flex-col rounded-[28px] p-6">
                  <div className="service-visual">
                    <img
                      src={service.image}
                      alt={`${service.title} consultation`}
                      className="service-image"
                      loading="lazy"
                    />
                    <div className="service-visual-glow" />
                  </div>
                  <p className="service-kicker mt-5">{service.badge}</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-[#201729]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-lg leading-8 text-[#5f5570]">{service.copy}</p>
                  <ul className="mt-6 space-y-3 text-sm text-[#342947]">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f2e6c1] text-[#b78218]">
                          <CheckIcon />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </button>
            ))}
          </div>

          <div className="mt-10 rounded-[32px] bg-[#140d21] p-7 text-white shadow-[0_26px_70px_rgba(20,13,33,0.22)] sm:p-9">
            <div className="grid gap-6 lg:grid-cols-[0.55fr_0.45fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.45)]">
                  selected path
                </p>
                <h3 className="mt-3 font-display text-4xl text-white">{activeService.detailTitle}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[rgba(255,255,255,0.74)]">
                  {activeService.detailCopy}
                </p>
              </div>
              <div className="rounded-[28px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] p-6">
                <p className="font-display text-2xl text-[#f6d56a]">Recommended next step</p>
                <p className="mt-3 text-sm leading-7 text-[rgba(255,255,255,0.74)]">
                  Each service can now open its own focused consultation form, so visitors do not have to
                  reselect the same problem type again inside the hero area.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openServiceForm(activeService.id)}
                    className="cosmic-button"
                  >
                    Request consultation
                  </button>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="ghost-button">
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-[#0f0a1a] py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <div className="tilt-surface" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
              <div className="divine-card rounded-[34px] p-6 sm:p-8">
                <div className="constellation-panel">
                  <div className="constellation-panel-inner about-visual">
                    <img
                      src={astrologerGallery.about}
                      alt="AstroVasudev consultation image"
                      className="about-image"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-5 flex justify-end">
                    <div className="experience-badge">
                      <span className="font-display text-4xl text-white">15+</span>
                      <span className="text-sm leading-5 text-[rgba(255,255,255,0.84)]">
                        Years of trusted experience
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="section-badge">Spiritual presence</span>
              <h2 className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl">
                Your trusted guide in Vedic astrology, presented with depth and atmosphere.
              </h2>
              <p className="mt-6 text-lg leading-9 text-[rgba(255,255,255,0.76)]">
                AstroVasudev is presented as calm, experienced, and spiritually grounded. The new design
                gives that trust a stronger stage with layered galaxies, subtle 3D motion, and sections
                that invite exploration instead of forcing a hard sell.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "15+ years experience",
                  "Thousands of happy clients",
                  "Expert in Vedic astrology",
                  "100% confidential guidance"
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-4 py-4 text-base text-[rgba(255,255,255,0.8)]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(214,173,61,0.16)] text-[#f6d56a]">
                      <CheckIcon />
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`tel:${phoneNumber}`} className="cosmic-button">
                  <PhoneIcon />
                  Call AstroVasudev
                </a>
                <a href="#videos" className="ghost-button">
                  Watch astrology videos
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-[#f6f0e8] py-20 text-[#201729]">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-light">Consultation journey</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl">
              A smoother path from curiosity to consultation.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5f5570]">
              The site now moves like a guided ritual. Every section builds confidence, then naturally pulls
              the visitor back toward a lead action.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {journeySteps.map((step) => (
              <article key={step.label} className="light-card rounded-[28px] p-6">
                <p className="font-display text-5xl text-[#d6ad3d]">{step.label}</p>
                <h3 className="mt-5 font-display text-2xl text-[#201729]">{step.title}</h3>
                <p className="mt-4 text-base leading-8 text-[#5f5570]">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="videos" className="relative overflow-hidden bg-[#0d0817] py-20">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge">Video gallery</span>
            <h2 className="mt-6 font-display text-4xl text-white sm:text-5xl">
              Watch astrology content inside a richer, more cinematic experience.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[rgba(255,255,255,0.74)]">
              Each video card is designed to feel touchable and alive, giving the page more depth while also
              supporting credibility through real AstroVasudev content.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {videoCards.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideoId(video.id)}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                className="tilt-surface text-left"
              >
                <article className="video-card overflow-hidden rounded-[28px]">
                  <div className="video-cover">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span className="video-watch-label">Watch Video</span>
                    <span className="video-play">
                      <PlayIcon />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-3xl text-white">{video.title}</h3>
                    <p className="mt-4 text-base leading-7 text-[rgba(255,255,255,0.72)]">{video.copy}</p>
                  </div>
                </article>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative bg-[#f6f0e8] py-20 text-[#201729]">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-badge-light">Contact AstroVasudev</span>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl">Reach out your way.</h2>
            <p className="mt-5 text-lg leading-8 text-[#5f5570]">
              Phone, email, and location are surfaced clearly, while the main lead form stays front and
              center for measurable enquiries.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {contactCards.map((card) => (
              <a key={card.title} href={card.href} target={card.title === "Address" ? "_blank" : undefined} rel={card.title === "Address" ? "noreferrer" : undefined}>
                <article className="light-card h-full rounded-[28px] p-7 transition duration-300 hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2e6c1] text-[#c95b23]">
                    {card.title === "Phone" ? <PhoneIcon /> : card.title === "Email" ? <MailIcon /> : <MapPinIcon />}
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-[#201729]">{card.title}</h3>
                  <p className="mt-4 break-words text-xl leading-8 text-[#c95b23]">{card.value}</p>
                  <p className="mt-4 text-base leading-8 text-[#5f5570]">{card.copy}</p>
                </article>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[#171418] py-16 text-center">
        <div className="section-shell">
          <p className="font-display text-5xl text-[#d6ad3d]">AstroVasudev</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[rgba(255,255,255,0.6)]">
            Trusted Vedic astrology services for life's biggest challenges. Available for consultations,
            calls, and WhatsApp support.
          </p>
          <p className="mt-8 text-base text-[rgba(255,255,255,0.45)]">
            {new Date().getFullYear()} AstroVasudev. All rights reserved.
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      {activeServiceForm ? (
        <div className="video-modal">
          <button
            type="button"
            className="video-modal-backdrop"
            onClick={closeServiceForm}
            aria-label="Close consultation form"
          />
          <div className="service-form-panel">
            <button type="button" onClick={closeServiceForm} className="video-modal-close">
              Close
            </button>

            <div className="service-form-shell">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[rgba(255,255,255,0.5)]">
                  consultation request
                </p>
                <h3 className="mt-3 font-display text-4xl text-white">
                  Start a {activeServiceForm.title} consultation
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[rgba(255,255,255,0.72)]">
                  Fill this form and we&apos;ll use it for the selected service. You can connect the final
                  submission flow to Google Sheets later without changing the user experience.
                </p>
              </div>

              <div className="service-form-selected">
                <span className="text-xs uppercase tracking-[0.22em] text-[rgba(255,255,255,0.45)]">
                  selected service
                </span>
                <p className="mt-3 font-display text-2xl text-white">{activeServiceForm.title}</p>
              </div>

              <form onSubmit={handleServiceSubmit} className="mt-8 grid gap-4">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />
                <input type="hidden" name="source" value="astrovasudev-service-popup" />
                <input type="hidden" name="problemType" value={activeServiceForm.title} />

                <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                  Full Name
                  <input name="name" required className="form-field-dark" placeholder="Enter your full name" />
                </label>

                <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
                  <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Mobile Number
                    <input
                      name="phone"
                      required
                      inputMode="numeric"
                      className="form-field-dark"
                      placeholder="Enter your 10-digit mobile number"
                    />
                  </label>

                  <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Email
                    <input
                      type="email"
                      name="email"
                      className="form-field-dark"
                      placeholder="Optional email address"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
                  <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Preferred Contact
                    <select name="preferredContact" defaultValue="Call" className="form-field-dark">
                      <option value="Call">Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Either">Either</option>
                    </select>
                  </label>

                  <div className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                    Problem Type
                    <div className="service-locked-field">{activeServiceForm.title}</div>
                  </div>
                </div>

                <label className="grid gap-2 text-sm text-[rgba(255,255,255,0.82)]">
                  Tell us more
                  <textarea
                    name="message"
                    className="form-field-dark min-h-32 resize-y"
                    placeholder="Share your concern, timing, or what kind of guidance you need."
                  />
                </label>

                <button
                  type="submit"
                  disabled={serviceLeadFeedback.state === "loading"}
                  className="submit-button"
                >
                  {serviceLeadFeedback.state === "loading"
                    ? "Sending..."
                    : "Get Consultation for This Service"}
                </button>

                <p
                  aria-live="polite"
                  className={`text-sm ${
                    serviceLeadFeedback.state === "error"
                      ? "text-[#ff9e99]"
                      : "text-[rgba(255,255,255,0.72)]"
                  }`}
                >
                  {serviceLeadFeedback.message ||
                    "This popup form is ready for your Google Sheet connection once you wire it in."}
                </p>
              </form>
            </div>
          </div>
        </div>
      ) : null}

      {activeVideoId ? (
        <div className="video-modal">
          <button type="button" className="video-modal-backdrop" onClick={() => setActiveVideoId(null)} aria-label="Close video" />
          <div className="video-modal-panel">
            <button type="button" onClick={() => setActiveVideoId(null)} className="video-modal-close">
              Close
            </button>
            <div className="aspect-video overflow-hidden rounded-[24px] bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title="AstroVasudev video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

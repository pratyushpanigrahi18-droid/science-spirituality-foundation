
import React from "react";
import RegressionModalities from "./RegressionModalities.tsx";

interface ServicePageProps {
  title: string;
  subtitle: string;
  sections: any[];
}

const reikiConcerns = [
  { name: "Headaches & Migraines", icon: "◉" },
  { name: "Quick Pain Relief", icon: "✦" },
  { name: "Neck & Back Pain", icon: "♧" },
  { name: "Joint Pain", icon: "◎" },
  { name: "Digestive Problems", icon: "❋" },
  { name: "Fatigue & Low Energy", icon: "☀" },
  { name: "Wellness Assessment", icon: "♡" },
  { name: "Chakra Cleaning", icon: "✺" },
  { name: "Chronic Pain & General Discomfort", icon: "✧" },
  { name: "Women's Wellness", icon: "❀" },
  { name: "Complex Health Conditions", icon: "✚" },
  { name: "Distance Healing", icon: "◈" },
  { name: "Psychic Surgery & Spiritual Protection from Negative Energies", icon: "◇" },
  { name: "Internal Organ Wellness & Support", icon: "♡" },
  { name: "Any Other", icon: "+" },
];

const dowsingAreas = [
  "Lost Things & Lost Persons",
  "Any Negative Energy on You",
  "Energy of a Place",
  "Past, Present & Future Questions",
  "Career & Professional Growth",
  "Marriage & Relationship Prospects",
  "Other Enquiries",
];

const plrConcerns = [
  { name: "Repeating Problems in Life", icon: "↻" },
  { name: "Relationship Difficulties", icon: "♡" },
  { name: "Recurring Physical Pain or Discomfort", icon: "✚" },
  { name: "Mental and Emotional Disturbances", icon: "☁" },
  { name: "Fears and Phobias", icon: "◈" },
  { name: "Anxiety and Insecurity", icon: "◉" },
  { name: "Emotional Triggers", icon: "⚡" },
  { name: "Feeling Stuck in Life", icon: "⌛" },
  { name: "Attachment and Difficulty Letting Go", icon: "∞" },
  { name: "Self-Worth and Confidence", icon: "✦" },
  { name: "Unexplained Connections or Familiarity", icon: "◇" },
  { name: "Recurring Dreams or Inner Imagery", icon: "☾" },
  { name: "Childhood or Early-Life Experiences", icon: "❀" },
  { name: "Spiritual Exploration and Curiosity", icon: "☀" },
  { name: "Addressing trauma and PTSD from past and present lives.", icon: "✧" },
  { name: "Overcoming self-sabotaging behaviors.", icon: "↺" },
  { name: "Enhancing creativity and accessing past life talents.", icon: "✿" },
  { name: "Clearing ancestral karma and inherited family trauma.", icon: "♧" },
  { name: "Releasing vows, contracts, and karmic debts.", icon: "∞" },
  { name: "Gaining clarity on life purpose and mission.", icon: "✥" },
  { name: "Breaking financial blockages related to past vows.", icon: "₹" },
  { name: "Healing grief and unresolved emotions after losing a loved one.", icon: "♡" },
  { name: "Releasing deep-seated anger and resentment.", icon: "♨" },
  { name: "Improving sleep disorders linked to past traumas.", icon: "☾" },
  { name: "Uncovering the origins of addictive behaviors.", icon: "↻" },
  { name: "Understanding and resolving gender identity struggles.", icon: "◎" },
  { name: "Strengthening self-love and acceptance.", icon: "♥" },
  { name: "Other Personal Concern", icon: "+" },
];

const ServicePage: React.FC<ServicePageProps> = ({
  title,
  subtitle,
  sections = [],
}) => {
  const safeTitle = (title ?? "").toLowerCase();
  const isReiki = safeTitle === "reiki healing";
  const isDowsing = safeTitle === "dowsing";
  const isPLR = safeTitle === "past life regression";
  const isFingerprint = safeTitle === "fingerprint analysis";
  const isManifestation = safeTitle === "manifestation";
  const isMeditation = safeTitle === "meditation";
  const [activeFingerprintTab, setActiveFingerprintTab] = React.useState("overview");
  const [activeManifestationTab, setActiveManifestationTab] = React.useState("overview");
  const [activeMeditationTab, setActiveMeditationTab] = React.useState("overview");

  // Desktop: scroll to the booking section.
  // Mobile: scroll directly to the actual booking form.
  const scrollToBooking = () => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const bookingSection = document.getElementById("booking");

    const bookingForm = isMobile
      ? document.querySelector<HTMLElement>(".booking-form-card")
      : null;

    const target = bookingForm || bookingSection;

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  function handleConcernClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    serviceName: string
  ): void {
    event.preventDefault();

    window.dispatchEvent(
      new CustomEvent<string>("ssf-select-service", {
        detail: serviceName,
      })
    );

    scrollToBooking();
  }

  return (
    <main className="service-page">
      <style>
        {`

          /* Reiki educational introduction only */
          .service-page .reiki-intro { padding: 62px 4% 52px; background: #f8f7f1; color: #173d2c; }
          .service-page .reiki-intro-inner { max-width: 1440px; margin: 0 auto; }
          .service-page .reiki-intro-heading { text-align: center; max-width: 1000px; margin: 0 auto 42px; }
          .service-page .reiki-eyebrow { display: block; font-size: 13px; font-weight: 700; letter-spacing: 2px; color: #a17c3d; margin-bottom: 9px; }
          .service-page .reiki-intro h2, .service-page .reiki-intro h3, .service-page .reiki-intro h4 { font-family: Georgia, "Times New Roman", serif; color: #173d2c; line-height: 1.2; }
          .service-page .reiki-intro h2 { font-size: clamp(34px, 4vw, 52px); margin: 0 0 12px; }
          .service-page .reiki-intro h3 { font-size: clamp(27px, 2.8vw, 36px); margin: 0 0 12px; }
          .service-page .reiki-intro h4 { font-size: 24px; margin: 0 0 9px; }
          .service-page .reiki-intro p { color: #53645a; line-height: 1.75; font-size: 18px; margin: 0; }
          .service-page .reiki-intro-overview { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; margin-bottom: 44px; }
          .service-page .reiki-intro-overview > div { background: #fff; border: 1px solid #e7e4d9; border-radius: 19px; padding: 38px 42px; }
          .service-page .reiki-process-heading { text-align: center; margin-bottom: 26px; }
          .service-page .reiki-process-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; margin-bottom: 38px; }
          .service-page .reiki-step { background: #fff; border: 1px solid #e5e7dc; border-radius: 18px; padding: 30px 26px; }
          .service-page .reiki-step > span { display: inline-flex; align-items: center; justify-content: center; width: 45px; height: 45px; border-radius: 50%; background: #eaf1e9; color: #23543b; font-size: 16px; font-weight: 700; margin-bottom: 18px; }
          .service-page .reiki-distance-panel { display: flex; align-items: flex-start; gap: 28px; background: #edf2e9; border: 1px solid #d9e5d6; border-radius: 20px; padding: 40px 46px; margin-bottom: 38px; }
          .service-page .reiki-distance-icon { display: flex; align-items: center; justify-content: center; flex: 0 0 52px; height: 52px; background: #fff; border-radius: 50%; font-size: 30px; color: #a17c3d; }
          .service-page .reiki-intro-close { text-align: center; max-width: 1000px; margin: 0 auto; }
          .service-page .reiki-intro-close .reiki-intro-disclaimer { font-size: 15px; color: #758078; margin-top: 16px; }
          @media (max-width: 900px) { .service-page .reiki-process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .service-page .reiki-intro-overview > div { padding: 28px; } }
          @media (max-width: 600px) { .service-page .reiki-intro { padding: 42px 5% 36px; } .service-page .reiki-intro h2 { font-size: 34px; } .service-page .reiki-intro h3 { font-size: 27px; } .service-page .reiki-intro p { font-size: 17px; } .service-page .reiki-intro-overview { grid-template-columns: 1fr; gap: 14px; } .service-page .reiki-intro-overview > div { padding: 25px 22px; } .service-page .reiki-process-grid { grid-template-columns: 1fr; gap: 14px; } .service-page .reiki-step { padding: 24px 22px; } .service-page .reiki-step h4 { font-size: 23px; } .service-page .reiki-step p { font-size: 17px; } .service-page .reiki-distance-panel { padding: 25px 22px; gap: 14px; } .service-page .reiki-distance-icon { flex: 0 0 38px; height: 38px; font-size: 23px; } }

          .service-page .reiki-service-hero {
            position: relative;
            width: 100%;
            overflow: hidden;
            background: #f5f1e8;
            line-height: 0;
          }

          .service-page .reiki-service-image {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            object-fit: contain;
            object-position: center center;
          }

          .service-page .dowsing-service-hero {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-height: 500px;
            overflow: hidden;
            padding: 70px 24px;
            background-image:
              linear-gradient(
                rgba(9, 29, 20, 0.42),
                rgba(9, 29, 20, 0.58)
              ),
              url("/dowsing-hero.webp");
            background-size: cover;
            background-position: center 45%;
            background-repeat: no-repeat;
            text-align: center;
          }

          .service-page .dowsing-service-hero-inner {
            position: relative;
            z-index: 1;
            width: min(100%, 900px);
            margin: 0 auto;
            color: #ffffff;
          }

          .service-page .dowsing-service-hero .service-page-label {
            margin-bottom: 18px;
            color: #f1dfb5;
            font-size: 14px;
            font-weight: 700;
            letter-spacing: 2.5px;
          }

          .service-page .dowsing-service-hero h1 {
            margin: 0 0 20px;
            color: #ffffff;
            font-family: Georgia, "Times New Roman", serif;
            font-size: clamp(52px, 7vw, 82px);
            font-weight: 500;
            line-height: 1.1;
          }

          .service-page .dowsing-service-hero-inner > p:last-child {
            max-width: 720px;
            margin: 0 auto;
            color: #ffffff;
            font-size: clamp(17px, 2vw, 21px);
            line-height: 1.7;
          }

          /* Past Life Regression hero */

          .service-page .plr-service-hero {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            aspect-ratio: 16 / 9;
            min-height: 560px;
            max-height: 820px;
            overflow: hidden;
            padding: 70px 24px;
            isolation: isolate;
            background: #18271f;
            background-image:
              linear-gradient(
                rgba(21, 42, 29, 0.30),
                rgba(21, 42, 29, 0.46)
              ),
           url("/plr-hero-final.webp?v=1");
            background-size: cover;
            background-position: center center;
            background-repeat: no-repeat;
            text-align: center;
          }

          .service-page .plr-service-hero-inner {
            position: relative;
            z-index: 1;
            width: min(100%, 900px);
            margin: 0 auto;
            color: #ffffff;
          }

          .service-page .plr-service-hero .service-page-label {
            margin-bottom: 18px;
            color: #e9e6c9;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 2.5px;
          }

          .service-page .plr-service-hero h1 {
            margin: 0 0 20px;
            color: #ffffff;
            font-family: Georgia, "Times New Roman", serif;
            font-size: clamp(42px, 6vw, 72px);
            font-weight: 500;
            line-height: 1.15;
          }

          .service-page .plr-service-hero-inner > p:last-child {
            max-width: 720px;
            margin: 0 auto;
            color: #ffffff;
            font-size: clamp(16px, 2vw, 20px);
            line-height: 1.7;
          }

          /* Manifestation diary hero image */
          .service-page .manifestation-service-hero {
            width: 100%;
            overflow: hidden;
            background: #f7f4eb;
            line-height: 0;
          }

          .service-page .manifestation-service-image {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            object-fit: contain;
            object-position: center;
          }

          /* Meditation service hero image */
          .service-page .meditation-service-hero {
            width: 100%;
            overflow: hidden;
            background: #19070a;
            line-height: 0;
          }

          .service-page .meditation-service-image {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            object-fit: contain;
            object-position: center;
          }

          /* Fingerprint Analysis hero image */
          .service-page .fingerprint-service-hero {
            width: 100%;
            overflow: hidden;
            background: #f7f4eb;
            line-height: 0;
          }

          .service-page .fingerprint-service-image {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            object-fit: contain;
            object-position: center;
          }

          /* Fingerprint Analysis information tabs */
           .fingerprint-tabs-section,
           .manifestation-tabs-section,
           .meditation-tabs-section {
             width: 100%; padding: 64px 5%; background: #f8f6ef; color: #173d2c;
           }
           .fingerprint-tabs-inner,
           .manifestation-tabs-inner,
           .meditation-tabs-inner { max-width: 1120px; margin: 0 auto; }
           .fingerprint-tabs-heading,
           .manifestation-tabs-heading,
           .meditation-tabs-heading {
             margin: 0 0 10px; text-align: center; color: #173d2c;
             font-family: Georgia, "Times New Roman", serif; font-size: clamp(28px, 4vw, 40px);
           }
           .fingerprint-tabs-intro,
           .manifestation-tabs-intro,
           .meditation-tabs-intro {
             max-width: 760px; margin: 0 auto 30px; text-align: center;
             color: #526258; line-height: 1.7;
           }
           .fingerprint-tab-list,
           .manifestation-tab-list,
           .meditation-tab-list {
             display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin: 0 0 22px;
           }
           .fingerprint-tab-button,
           .manifestation-tab-button,
           .meditation-tab-button {
             border: 1px solid #b99a5a; border-radius: 999px; padding: 12px 22px;
             background: #fff; color: #173d2c; font: inherit; font-weight: 600; cursor: pointer;
             transition: background 0.2s ease, color 0.2s ease;
           }
           .fingerprint-tab-button[aria-selected="true"],
           .manifestation-tab-button[aria-selected="true"],
           .meditation-tab-button[aria-selected="true"] {
             background: #173d2c; border-color: #173d2c; color: #fff;
           }
           .fingerprint-tab-button:focus-visible,
           .manifestation-tab-button:focus-visible,
           .meditation-tab-button:focus-visible { outline: 3px solid #d7b66e; outline-offset: 3px; }
           .fingerprint-tab-panel,
           .manifestation-tab-panel,
           .meditation-tab-panel {
             min-height: 190px; padding: 30px clamp(20px, 4vw, 42px);
             border: 1px solid rgba(185, 154, 90, 0.45); border-radius: 20px;
             background: #fff; box-shadow: 0 12px 30px rgba(23, 61, 44, 0.07);
           }
           .fingerprint-tab-panel h3,
           .manifestation-tab-panel h3,
           .meditation-tab-panel h3 {
             margin: 0 0 12px; color: #173d2c; font-family: Georgia, "Times New Roman", serif; font-size: 25px;
           }
           .fingerprint-tab-panel p,
           .manifestation-tab-panel p,
           .meditation-tab-panel p { margin: 0 0 12px; color: #46564b; line-height: 1.75; }
           .fingerprint-tab-panel p:last-child,
           .manifestation-tab-panel p:last-child,
           .meditation-tab-panel p:last-child { margin-bottom: 0; }
           @media (max-width: 600px) {
             .fingerprint-tabs-section,
             .manifestation-tabs-section,
             .meditation-tabs-section { padding: 46px 5%; }
             .fingerprint-tab-list,
             .manifestation-tab-list,
             .meditation-tab-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
             .fingerprint-tab-button,
             .manifestation-tab-button,
             .meditation-tab-button { padding: 11px 8px; font-size: 14px; }
             .fingerprint-tab-panel,
             .manifestation-tab-panel,
             .meditation-tab-panel { min-height: 0; padding: 24px 20px; }
           }

           .service-page .service-page-hero {
            position: relative;
            z-index: 1;
          }

          .service-page .service-page-content {
            position: relative;
            z-index: 2;
            line-height: normal;
          }

          .reiki-concerns-section,
          .dowsing-areas-section,
          .plr-concerns-section {
            width: 100%;
            padding: 70px 4%;
            text-align: center;
          }

          .reiki-concerns-title,
          .dowsing-areas-title,
          .plr-concerns-title {
            margin-bottom: 45px;
          }

          .reiki-concerns-title h2,
          .dowsing-areas-title h2,
          .plr-concerns-title h2 {
            margin-bottom: 12px;
          }

          .reiki-concerns-title p,
          .dowsing-areas-title p,
          .plr-concerns-title p {
            max-width: 750px;
            margin: 0 auto;
            line-height: 1.7;
          }

          .reiki-concerns-grid,
          .dowsing-areas-grid,
          .plr-concerns-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
            max-width: 1200px;
            margin: 0 auto;
          }

          .reiki-concern-card,
          .dowsing-area-card,
          .plr-concern-card {
            min-height: 125px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 25px 22px;
            border-radius: 18px;
            text-decoration: none;
            background: linear-gradient(
              135deg,
              #ffffff,
              #f8f3fb
            );
            border: 1px solid rgba(112, 79, 145, 0.12);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
            transition:
              transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
            cursor: pointer;
          }

          .reiki-concern-card:hover,
          .dowsing-area-card:hover,
          .plr-concern-card:hover {
            transform: translateY(-7px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.14);
            border-color: rgba(112, 79, 145, 0.35);
          }

          .reiki-concern-name,
          .dowsing-area-name,
          .plr-concern-name {
            font-size: 1.12rem;
            font-weight: 600;
            color: #3f3151;
            line-height: 1.45;
          }

                     /* Reiki-only compact icon cards; other services remain unchanged */
           .reiki-concerns-grid {
             grid-template-columns: repeat(3, minmax(0, 1fr));
             gap: 16px;
           }
           .reiki-concern-card {
             min-height: 112px;
             padding: 18px 16px;
             flex-direction: column;
             gap: 10px;
             background: linear-gradient(145deg, #fffefa, #f3f7f0);
             border: 1px solid rgba(40, 92, 63, 0.18);
             box-shadow: 0 6px 18px rgba(20, 65, 42, 0.07);
           }
           .reiki-concern-card:hover {
             border-color: #8ba88e;
           }
           .reiki-concern-icon {
             display: flex;
             align-items: center;
             justify-content: center;
             width: 38px;
             height: 38px;
             border-radius: 50%;
             background: #e9f1e6;
             color: #285b40;
             font-size: 23px;
             line-height: 1;
             flex-shrink: 0;
           }
           .reiki-concern-name {
             color: #214e36;
             font-size: 1rem;
           }
           .reiki-concern-card:focus-visible {
             outline: 3px solid #b99a5a;
             outline-offset: 3px;
           }

/* Centre the seventh Dowsing card on desktop */
          @media (min-width: 901px) {
            .dowsing-areas-grid > .dowsing-area-card:nth-child(7) {
              grid-column: 2;
            }
          }

          @media (max-width: 900px) {
            .reiki-concerns-grid,
            .dowsing-areas-grid,
            .plr-concerns-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 20px;
            }

            /* Centre the seventh Dowsing card on tablet */
            .dowsing-areas-grid > .dowsing-area-card:nth-child(7) {
              grid-column: 1 / -1;
              width: calc(50% - 10px);
              justify-self: center;
            }
          }

          @media (max-width: 600px) {
            .service-page .dowsing-service-hero {
              min-height: 390px;
              padding: 55px 20px;
              background-position: center center;
            }

            .service-page .dowsing-service-hero h1 {
              font-size: 48px;
            }

            .service-page .dowsing-service-hero .service-page-label {
              font-size: 11px;
              letter-spacing: 1.8px;
            }

            .service-page .plr-service-hero {
              aspect-ratio: auto;
              min-height: 460px;
              max-height: none;
              padding: 55px 20px;
              background-size: cover;
              background-position: center center;
              background-color: #18271f;
            }

            .service-page .plr-service-hero h1 {
              font-size: 42px;
            }

            .service-page .plr-service-hero .service-page-label {
              font-size: 10px;
              letter-spacing: 1.6px;
            }

            .reiki-concerns-section,
            .dowsing-areas-section,
            .plr-concerns-section {
              padding: 50px 5%;
            }

            .reiki-concerns-grid,
            .dowsing-areas-grid,
            .plr-concerns-grid {
              grid-template-columns: 1fr;
              gap: 18px;
            }

            .dowsing-areas-grid > .dowsing-area-card:nth-child(7) {
              grid-column: auto;
              width: 100%;
            }

            .reiki-concern-card,
            .dowsing-area-card,
            .plr-concern-card {
              min-height: 105px;
              padding: 22px 18px;
            }

            .reiki-concern-name,
            .dowsing-area-name,
            .plr-concern-name {
              font-size: 1.05rem;
            }
          }

          /* PLR-only wider icon cards */
          .service-page .plr-concerns-section { padding-top: 28px; }
          .service-page .plr-concerns-grid { max-width: 1440px; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
          .service-page .plr-concern-card { min-width: 0; min-height: 140px; flex-direction: column; gap: 12px; padding: 24px; background: linear-gradient(145deg, #fffefa, #f3f7f0); border: 1px solid rgba(40,92,63,.18); }
          .service-page .plr-concern-icon { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: #e9f1e6; color: #285b40; font-size: 26px; flex-shrink: 0; }
          .service-page .plr-concern-name { color: #214e36; font-size: 1.12rem; overflow-wrap: anywhere; }
          .service-page .plr-concern-card:focus-visible { outline: 3px solid #b99a5a; outline-offset: 3px; }
          @media (max-width: 600px) { .service-page .plr-concerns-grid { grid-template-columns: 1fr; gap: 16px; } }
        `}
      </style>

      {isReiki ? (
        <section className="reiki-service-hero">
          <img
            src="/reiki-hero-final.webp"
            alt="Reiki Healing"
            className="reiki-service-image"
          />
        </section>
      ) : isDowsing ? (
        <section className="dowsing-service-hero">
          <div className="dowsing-service-hero-inner">
            <p className="service-page-label">
              SCIENCE & SPIRITUALITY FOUNDATION
            </p>

            <h1>{title}</h1>

            <p>{subtitle}</p>
          </div>
        </section>
      ) : isPLR ? (
        <section className="plr-service-hero">
          <div className="plr-service-hero-inner">
            <p className="service-page-label">
              SCIENCE & SPIRITUALITY FOUNDATION
            </p>

            <h1>{title}</h1>

            <p>{subtitle}</p>
          </div>
        </section>
      ) : isManifestation ? (
        <section className="manifestation-service-hero">
          <img
            src="/ssf-manifestation-diary.webp"
            alt="Manifestation: writing intentions in a diary and visualising meaningful goals becoming reality"
            className="manifestation-service-image"
            loading="eager"
          />
        </section>
      ) : isMeditation ? (
        <section className="meditation-service-hero">
          <img
            src="/ssf-meditation-hero.webp"
            alt="Meditation at Science & Spirituality Foundation"
            className="meditation-service-image"
            loading="eager"
          />
        </section>
      ) : isFingerprint ? (
        <section className="fingerprint-service-hero">
          <img
            src="/ssf-fingerprints-brain-hero.webp"
            alt="Science and Spirituality Foundation: Fingerprints and the Brain"
            className="fingerprint-service-image"
            loading="eager"
          />
        </section>
      ) : (
        <section className="service-page-hero">
          <div className="service-page-hero-inner">
            <p className="service-page-label">
              SCIENCE & SPIRITUALITY FOUNDATION
            </p>

            <h1>{title}</h1>

            <p>{subtitle}</p>
          </div>
        </section>
      )}

      <div className="service-page-content">
        {isPLR && <RegressionModalities />}
        {isPLR && (
          <section className="plr-concerns-section">
            <div className="plr-concerns-title">
              <h2>What Would You Like to Explore?</h2>

              <p>
                Choose an area you would like to explore during your
                Past Life Regression enquiry.
              </p>
            </div>

            <div className="plr-concerns-grid">
              {plrConcerns.map((concern) => (
                <a
                  key={concern.name}
                  href="#booking"
                  className="plr-concern-card"
                  onClick={(event) =>
                    handleConcernClick(event, "Past Life Regression")
                  }
                >
                  <span className="plr-concern-icon" aria-hidden="true">{concern.icon}</span>
                  <div className="plr-concern-name">{concern.name}</div>
                </a>
              ))}
            </div>
          </section>
        )}

        {isManifestation && (
          <section className="manifestation-tabs-section">
            <div className="manifestation-tabs-inner">
              <h2 className="manifestation-tabs-heading">Explore Manifestation</h2>
              <p className="manifestation-tabs-intro">
                A conscious practice of clarifying what matters to you, visualising your goals and taking meaningful steps towards them.
              </p>
              <div className="manifestation-tab-list" role="tablist" aria-label="Manifestation topics">
                <button type="button" role="tab" id="manifestation-tab-overview" aria-selected={activeManifestationTab === "overview"} aria-controls="manifestation-tab-content" className="manifestation-tab-button" onClick={() => setActiveManifestationTab("overview")}>Overview</button>
                <button type="button" role="tab" id="manifestation-tab-principles" aria-selected={activeManifestationTab === "principles"} aria-controls="manifestation-tab-content" className="manifestation-tab-button" onClick={() => setActiveManifestationTab("principles")}>Core Principles</button>
                <button type="button" role="tab" id="manifestation-tab-tools" aria-selected={activeManifestationTab === "tools"} aria-controls="manifestation-tab-content" className="manifestation-tab-button" onClick={() => setActiveManifestationTab("tools")}>Process & Tools</button>
                <button type="button" role="tab" id="manifestation-tab-benefits" aria-selected={activeManifestationTab === "benefits"} aria-controls="manifestation-tab-content" className="manifestation-tab-button" onClick={() => setActiveManifestationTab("benefits")}>Benefits</button>
                <button type="button" role="tab" id="manifestation-tab-practice" aria-selected={activeManifestationTab === "practice"} aria-controls="manifestation-tab-content" className="manifestation-tab-button" onClick={() => setActiveManifestationTab("practice")}>Practice Guide</button>
              </div>
              <div className="manifestation-tab-panel" id="manifestation-tab-content" role="tabpanel" aria-labelledby={`manifestation-tab-${activeManifestationTab}`}>
                {activeManifestationTab === "overview" && (
                  <>
                    <h3>What Is Manifestation?</h3>
                    <p>Manifestation can be approached as a reflective process of identifying what you want to work towards, bringing your attention to that intention and aligning your everyday choices with it.</p>
                    <p>Visualisation can help you imagine a desired outcome, while planning and consistent action help translate that intention into practical steps. Visualisation alone cannot guarantee an outcome.</p>
                  </>
                )}
                {activeManifestationTab === "principles" && (
                  <>
                    <h3>Core Principles</h3>
                    <p><strong>Clarity:</strong> define what is meaningful and specific to you. <strong>Self-awareness:</strong> understand the reasons behind your intention. <strong>Constructive mindset:</strong> practise supportive and realistic self-talk.</p>
                    <p><strong>Alignment:</strong> connect your daily choices with your priorities. <strong>Inspired action:</strong> take practical steps, learn from setbacks and adjust your approach.</p>
                  </>
                )}
                {activeManifestationTab === "tools" && (
                  <>
                    <h3>Process & Tools</h3>
                    <p>Use intention-setting and journaling to put your goals into words. Try visualisation as a form of mental rehearsal: imagine the process, the effort involved and how you might respond to challenges.</p>
                    <p>Affirmations can be used as supportive self-talk. Pair them with an action plan, realistic milestones and regular reflection.</p>
                  </>
                )}
                {activeManifestationTab === "benefits" && (
                  <>
                    <h3>What the Practice May Support</h3>
                    <p>A structured manifestation practice may help you clarify priorities, focus attention, strengthen motivation and reflect on the habits that support your goals.</p>
                  </>
                )}
                {activeManifestationTab === "practice" && (
                  <>
                    <h3>A Simple Daily Practice</h3>
                    <p>Write one meaningful intention in your diary. Describe why it matters, visualise the next realistic step and identify one action you can take today.</p>
                    <p>At the end of the day, note what you did, what you learned and what you will adjust tomorrow. Keep your goals flexible and your actions practical.</p>
                  </>
                )}
              </div>
            </div>
          </section>
        )}

        {isMeditation && (
          <section className="meditation-tabs-section">
            <div className="meditation-tabs-inner">
              <h2 className="meditation-tabs-heading">Explore Meditation</h2>
              <p className="meditation-tabs-intro">
                Discover practical meditation approaches to develop present-moment awareness, focus and a calmer daily routine.
              </p>
              <div className="meditation-tab-list" role="tablist" aria-label="Meditation topics">
                <button type="button" role="tab" id="meditation-tab-overview" aria-selected={activeMeditationTab === "overview"} aria-controls="meditation-tab-content" className="meditation-tab-button" onClick={() => setActiveMeditationTab("overview")}>Overview</button>
                <button type="button" role="tab" id="meditation-tab-types" aria-selected={activeMeditationTab === "types"} aria-controls="meditation-tab-content" className="meditation-tab-button" onClick={() => setActiveMeditationTab("types")}>Types of Meditation</button>
                <button type="button" role="tab" id="meditation-tab-techniques" aria-selected={activeMeditationTab === "techniques"} aria-controls="meditation-tab-content" className="meditation-tab-button" onClick={() => setActiveMeditationTab("techniques")}>Techniques</button>
                <button type="button" role="tab" id="meditation-tab-benefits" aria-selected={activeMeditationTab === "benefits"} aria-controls="meditation-tab-content" className="meditation-tab-button" onClick={() => setActiveMeditationTab("benefits")}>Benefits</button>
                <button type="button" role="tab" id="meditation-tab-practice" aria-selected={activeMeditationTab === "practice"} aria-controls="meditation-tab-content" className="meditation-tab-button" onClick={() => setActiveMeditationTab("practice")}>Practice Guide</button>
              </div>
              <div className="meditation-tab-panel" id="meditation-tab-content" role="tabpanel" aria-labelledby={`meditation-tab-${activeMeditationTab}`}>
                {activeMeditationTab === "overview" && (
                  <>
                    <h3>What Is Meditation?</h3>
                    <p>Meditation is a practice of training attention and awareness. It can involve observing the breath, noticing thoughts and sensations, repeating a mantra or cultivating kindness.</p>
                    <p>The aim is not to force the mind to become blank, but to notice when attention wanders and gently bring it back to the chosen point of focus.</p>
                  </>
                )}
                {activeMeditationTab === "types" && (
                  <>
                    <h3>Types of Meditation</h3>
                    <p><strong>Mindfulness meditation:</strong> observing present-moment thoughts and sensations. <strong>Breath awareness:</strong> gently following the natural rhythm of breathing. <strong>Mantra meditation:</strong> returning attention to a repeated word or phrase.</p>
                    <p><strong>Body scan:</strong> noticing sensations across the body. <strong>Loving-kindness meditation:</strong> cultivating kind and compassionate intentions towards yourself and others.</p>
                  </>
                )}
                {activeMeditationTab === "techniques" && (
                  <>
                    <h3>Simple Meditation Techniques</h3>
                    <p>Choose a quiet place and a comfortable, stable posture. Set a short timer, soften your gaze or close your eyes, and allow your breathing to remain natural.</p>
                    <p>When you notice your attention wandering, acknowledge it without judgement and gently return to your breath, mantra or chosen focus.</p>
                  </>
                )}
                {activeMeditationTab === "benefits" && (
                  <>
                    <h3>What Regular Practice May Support</h3>
                    <p>For some people, regular meditation may support stress management, attention, self-awareness and emotional regulation. Experiences vary, and meditation is not a substitute for professional medical or mental-health care.</p>
                  </>
                )}
                {activeMeditationTab === "practice" && (
                  <>
                    <h3>A Beginner's Practice Guide</h3>
                    <p>Begin with five minutes. Sit comfortably, relax your shoulders and follow your natural breathing. There is no need to control or deepen each breath.</p>
                    <p>Practise consistently at a time that suits you. Increase the duration gradually if comfortable, and choose a different meditation method if focusing on the breath feels uncomfortable.</p>
                  </>
                )}
              </div>
            </div>
          </section>
        )}

        {isFingerprint && (
          <section className="fingerprint-tabs-section">
            <div className="fingerprint-tabs-inner">
              <h2 className="fingerprint-tabs-heading">Explore Fingerprint Analysis</h2>
              <p className="fingerprint-tabs-intro">
                Learn about fingerprint patterns, their formation and the limits of what fingerprint analysis can tell us.
              </p>
              <div className="fingerprint-tab-list" role="tablist" aria-label="Fingerprint analysis topics">
                <button type="button" role="tab" id="fingerprint-tab-overview" aria-selected={activeFingerprintTab === "overview"} aria-controls="fingerprint-tab-content" className="fingerprint-tab-button" onClick={() => setActiveFingerprintTab("overview")}>Overview</button>
                <button type="button" role="tab" id="fingerprint-tab-patterns" aria-selected={activeFingerprintTab === "patterns"} aria-controls="fingerprint-tab-content" className="fingerprint-tab-button" onClick={() => setActiveFingerprintTab("patterns")}>Fingerprint Patterns</button>
                <button type="button" role="tab" id="fingerprint-tab-development" aria-selected={activeFingerprintTab === "development"} aria-controls="fingerprint-tab-content" className="fingerprint-tab-button" onClick={() => setActiveFingerprintTab("development")}>Brain & Development</button>
                <button type="button" role="tab" id="fingerprint-tab-guidance" aria-selected={activeFingerprintTab === "guidance"} aria-controls="fingerprint-tab-content" className="fingerprint-tab-button" onClick={() => setActiveFingerprintTab("guidance")}>Analysis & Guidance</button>
              </div>
              <div className="fingerprint-tab-panel" id="fingerprint-tab-content" role="tabpanel" aria-labelledby={`fingerprint-tab-${activeFingerprintTab}`}>
                {activeFingerprintTab === "overview" && (
                  <>
                    <h3>Understanding Your Fingerprints</h3>
                    <p>Fingerprints are the distinct ridge patterns on the fingertips. They form before birth and generally remain stable throughout life, making them useful for identification.</p>
                    <p>Dermatoglyphics is the scientific study of epidermal ridge patterns on fingers, palms and soles.</p>
                  </>
                )}
                {activeFingerprintTab === "patterns" && (
                  <>
                    <h3>Three Common Pattern Groups</h3>
                    <p><strong>Loops</strong> curve into the fingertip and exit on the same side; <strong>whorls</strong> form circular or spiral-like patterns; and <strong>arches</strong> rise and pass across the fingertip.</p>
                    <p>Each group has variations. A fingerprint examiner studies ridge flow and detail rather than relying only on the broad pattern name.</p>
                  </>
                )}
                {activeFingerprintTab === "development" && (
                  <>
                    <h3>Fingerprints, Brain & Development</h3>
                    <p>Fingerprint patterns form during prenatal development, at a time when the brain and nervous system are also developing. The skin and nervous system share an early embryological origin, which is why fingerprint patterns are studied in relation to brain and nervous-system development.</p>
                  </>
                )}
                {activeFingerprintTab === "guidance" && (
                  <>
                    <h3>What an Analysis Session Covers</h3>
                    <p>A session can introduce visible fingerprint patterns and explain the basics of dermatoglyphics in an educational and exploratory setting.</p>
                  </>
                )}
              </div>
            </div>
          </section>
        )}


        {isReiki && (
          <section className="reiki-intro" aria-label="Understanding Reiki">
            <div className="reiki-intro-inner">
              <div className="reiki-intro-heading">
                <span className="reiki-eyebrow">UNDERSTANDING REIKI</span>
                <h2>A Gentle Approach to Inner Balance</h2>
                <p>Discover the tradition, understand the experience, and choose the session that feels right for you.</p>
              </div>

              <div className="reiki-intro-overview">
                <div>
                  <span className="reiki-eyebrow">THE PRACTICE</span>
                  <h3>What Is Reiki?</h3>
                  <p>Reiki is a Japanese complementary wellbeing practice associated with relaxation, inner balance and spiritual awareness. In traditional teachings, Reiki refers to universal life energy.</p>
                </div>
                <div>
                  <span className="reiki-eyebrow">ITS ORIGIN</span>
                  <h3>Where Did It Begin?</h3>
                  <p>Modern Reiki developed in Japan in the early 20th century through the teachings of Mikao Usui. It is now practised worldwide.</p>
                </div>
              </div>

              <div className="reiki-process-heading">
                <span className="reiki-eyebrow">YOUR EXPERIENCE</span>
                <h3>How a Reiki Session Works</h3>
              </div>
              <div className="reiki-process-grid">
                <div className="reiki-step"><span>01</span><h4>Consultation</h4><p>We listen to your concerns and explain what to expect.</p></div>
                <div className="reiki-step"><span>02</span><h4>Preparation</h4><p>Relax comfortably, fully clothed, in a calm setting.</p></div>
                <div className="reiki-step"><span>03</span><h4>Reiki Practice</h4><p>Hands are placed lightly on or above the body, with your consent.</p></div>
                <div className="reiki-step"><span>04</span><h4>Reflection</h4><p>We discuss your experience and answer questions.</p></div>
              </div>

              <div className="reiki-distance-panel">
                <div className="reiki-distance-icon" aria-hidden="true">✧</div>
                <div><span className="reiki-eyebrow">FROM WHEREVER YOU ARE</span><h3>Distance Reiki Healing</h3><p>Distance Reiki is a traditional spiritual practice conducted remotely. After a brief consultation, you relax at home at an agreed time while the practitioner carries out the practice, followed by a short check-in.</p></div>
              </div>

              <div className="reiki-intro-close">
                <h3>Begin Your Reiki Journey</h3>
                <p>Explore Reiki for relaxation and personal wellbeing. More detailed guidance is shared when you proceed with a consultation.</p>
                <p className="reiki-intro-disclaimer">Reiki is complementary wellbeing support, not a substitute for medical diagnosis or treatment.</p>
              </div>
            </div>
          </section>
        )}

        {!isReiki && !isPLR && sections.map((section, index) => (
          <section className="service-page-section" key={index}>
            {section.title && <h2>{section.title}</h2>}
            {section.heading && <h2>{section.heading}</h2>}

            {typeof section.content === "string" && (
              <p>{section.content}</p>
            )}

            {Array.isArray(section.content) &&
              section.content.map(
                (paragraph: string, paragraphIndex: number) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                )
              )}

            {Array.isArray(section.paragraphs) &&
              section.paragraphs.map(
                (paragraph: string, paragraphIndex: number) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                )
              )}

            {Array.isArray(section.bullets) &&
              section.bullets.length > 0 && (
                <ul>
                  {section.bullets.map(
                    (bullet: string, bulletIndex: number) => (
                      <li key={bulletIndex}>{bullet}</li>
                    )
                  )}
                </ul>
              )}

            {section.note && (
              <div className="service-page-note">
                {section.note}
              </div>
            )}
          </section>
        ))}

        {isReiki && (
          <section className="reiki-concerns-section">
            <div className="reiki-concerns-title">
              <h2>Are You Facing Any of These?</h2>

              <p>
                Explore Reiki as a complementary practice for relaxation,
                emotional wellbeing, self-awareness and personal balance.
              </p>
            </div>

            <div className="reiki-concerns-grid">
              {reikiConcerns.map((concern) => (
                <a
                  key={concern.name}
                  href="#booking"
                  className="reiki-concern-card"
                  onClick={(event) =>
                    handleConcernClick(event, "Reiki Healing")
                  }
                >
                  <span className="reiki-concern-icon" aria-hidden="true">{concern.icon}</span>
                  <div className="reiki-concern-name">{concern.name}</div>
                </a>
              ))}
            </div>
          </section>
        )}

        {isDowsing && (
          <section className="dowsing-areas-section">
            <div className="dowsing-areas-title">
              <h2>Explore the Unknown</h2>

              <p>
                Explore your questions and enquiries through a personalised
                dowsing session.
              </p>
            </div>

            <div className="dowsing-areas-grid">
              {dowsingAreas.map((area) => (
                <a
                  key={area}
                  href="#booking"
                  className="dowsing-area-card"
                  onClick={(event) =>
                    handleConcernClick(event, "Dowsing")
                  }
                >
                  <div className="dowsing-area-name">{area}</div>
                </a>
              ))}
            </div>
          </section>
        )}



        <div className="service-page-actions">
          <a
            href="#booking"
            className="service-page-button"
            onClick={(event) => {
              event.preventDefault();

              if (isReiki || isDowsing || isPLR || isFingerprint || isManifestation || isMeditation) {
                window.dispatchEvent(
                  new CustomEvent<string>("ssf-select-service", {
                    detail: isReiki
                      ? "Reiki Healing"
                      : isDowsing
                      ? "Dowsing"
                      : isPLR
                      ? "Past Life Regression"
                      : isFingerprint
                      ? "Fingerprint Analysis"
                      : isManifestation
                      ? "Manifestation"
                      : "Meditation",
                  })
                );
              }

              scrollToBooking();
            }}
          >
            Book a Session
          </a>

          <a
            href="#contact"
            className="service-page-button secondary"
          >
            Contact Us
          </a>
        </div>
      </div>
    </main>
  );
};

export default ServicePage;

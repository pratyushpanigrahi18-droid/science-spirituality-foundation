import React, { useEffect, useRef, useState } from "react";

const sessionStats = [
  { value: 50, label: "PLR & Regression Sessions" },
  { value: 60, label: "Reiki Sessions" },
  { value: 10, label: "Countries Reached" },
];

const About: React.FC = () => {
  const statsRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = statsRef.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 1300;
        const tick = (now: number) => {
          const elapsed = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          setProgress(elapsed === 1 ? 1 : eased);
          if (elapsed < 1) frame = window.requestAnimationFrame(tick);
        };

        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const tiltPortrait = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const wrapper = event.currentTarget;
    const rect = wrapper.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    wrapper.style.setProperty("--ssf-portrait-x", `${-y * 9}deg`);
    wrapper.style.setProperty("--ssf-portrait-y", `${x * 9}deg`);
  };

  const resetPortrait = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--ssf-portrait-x");
    event.currentTarget.style.removeProperty("--ssf-portrait-y");
  };

  return (
    <>
      <style>{`
        .ssf-about-redesign {
          background: #f3efe5;
          padding: 90px 32px;
        }

        .ssf-about-redesign .about-container {
          display: block;
          width: min(100%, 1320px);
          max-width: 1320px;
          margin: 0 auto;
        }

        .ssf-about-redesign .about-content {
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          gap: clamp(45px, 7vw, 110px);
          align-items: center;
          width: 100%;
          max-width: none;
          margin: 0 auto 100px;
          padding: 55px 60px;
          background: #faf8f2;
          border: 1px solid rgba(23, 63, 42, 0.10);
          border-radius: 8px;
          box-shadow: 0 12px 35px rgba(13, 47, 32, 0.06);
        }

        .ssf-about-redesign .about-intro-heading {
          padding-right: 20px;
          border-right: 1px solid rgba(184, 154, 90, 0.55);
        }

        .ssf-about-redesign .section-tag {
          margin: 0 0 22px;
          color: #92743a;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 2px;
          line-height: 1.7;
        }

        .ssf-about-redesign .about-intro-heading h2 {
          margin: 0;
          color: #173f2a;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(44px, 4.2vw, 62px);
          font-weight: 500;
          line-height: 1.12;
        }

        .ssf-about-redesign .about-intro-heading h2 span {
          display: block;
          color: #b89a5a;
        }

        .ssf-about-redesign .about-intro-copy p {
          margin: 0 0 22px;
          color: #53635a;
          font-size: 19px;
          line-height: 1.9;
        }

        .ssf-about-redesign .about-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 54px;
          margin-top: 8px;
          padding: 0 30px;
          background: #173f2a;
          color: #ffffff;
          border-radius: 3px;
          font-size: 16px;
          font-weight: 700;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .ssf-about-redesign .about-button:hover {
          background: #24583b;
          transform: translateY(-2px);
        }

        /* Session counters */
        .ssf-about-redesign .ssf-case-stats {
          width: 100%;
          margin: 0 auto 80px;
          padding: clamp(25px, 4vw, 45px);
          box-sizing: border-box;
          background: #173f2a;
          border: 1px solid #244f38;
          border-radius: 12px;
          color: #fff;
          box-shadow: 0 10px 28px rgba(13, 47, 32, 0.12);
        }

        .ssf-about-redesign .ssf-case-stats-heading {
          margin: 0 0 26px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(27px, 3.2vw, 40px);
          font-weight: 500;
          line-height: 1.25;
          text-align: center;
        }

        .ssf-about-redesign .ssf-case-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0;
        }

        .ssf-about-redesign .ssf-case-item {
          min-width: 0;
          padding: 6px 18px;
          text-align: center;
        }

        .ssf-about-redesign .ssf-case-item + .ssf-case-item {
          border-left: 1px solid rgba(223, 189, 128, 0.36);
        }

        .ssf-about-redesign .ssf-case-number {
          display: block;
          margin: 0 0 8px;
          color: #dfbd80;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(40px, 5vw, 68px);
          font-variant-numeric: tabular-nums;
          font-weight: 600;
          line-height: 1.1;
          white-space: nowrap;
        }

        .ssf-about-redesign .ssf-case-label {
          display: block;
          color: #f5f2e9;
          font-size: clamp(14px, 1.6vw, 17px);
          font-weight: 500;
          line-height: 1.5;
          overflow-wrap: break-word;
        }

        .ssf-about-redesign .ssf-case-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        /* Founder profile layout */

        .ssf-about-redesign .founder-profile {
          display: grid;
          grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
          gap: clamp(35px, 4vw, 65px);
          align-items: start;
          width: 100%;
          margin: 0 auto 100px;
        }

        .ssf-about-redesign .founder-image-wrapper {
          width: 100%;
          max-width: 420px;
          align-self: start;
          margin: 0;
          padding: 7px 8px 14px;
          box-sizing: border-box;
          perspective: 1000px;
          --ssf-portrait-x: 0deg;
          --ssf-portrait-y: 0deg;
        }

        .ssf-about-redesign .ssf-founder-portrait {
          position: relative;
          isolation: isolate;
          width: 100%;
          box-sizing: border-box;
          padding: 7px;
          border: 1px solid #c5a86a;
          border-radius: 16px;
          background: #173f2a;
          box-shadow: 7px 9px 0 #c8b17a,
                      12px 16px 0 rgba(23, 63, 42, 0.12),
                      0 14px 30px rgba(13, 47, 32, 0.19);
          transform: rotateX(var(--ssf-portrait-x)) rotateY(var(--ssf-portrait-y));
          transform-style: preserve-3d;
          transition: transform 180ms ease-out;
        }

        .ssf-about-redesign .founder-image {
          display: block;
          width: 100%;
          height: auto;
          max-width: 100%;
          object-fit: contain;
          object-position: center top;
          border-radius: 10px;
        }

        @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
          .ssf-about-redesign .ssf-founder-portrait {
            transform: none;
            transition: none;
          }
        }

        .ssf-about-redesign .founder-profile-content {
          min-width: 0;
          align-self: start;
          margin: 0;
        }

        .ssf-about-redesign .founder-profile-content > .section-tag {
          margin-top: 0;
        }

        .ssf-about-redesign .founder-profile-content h2 {
          margin: 0 0 10px;
          color: #173f2a;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 3.2vw, 54px);
          font-weight: 500;
          line-height: 1.2;
        }

        .ssf-about-redesign .founder-profile-content h2 span {
          color: #b89a5a;
        }

        .ssf-about-redesign .founder-title {
          margin: 0 0 18px;
          color: #173f2a;
          font-size: 17px;
          font-weight: 700;
        }

        /* Founder credentials */

        .ssf-about-redesign .founder-credentials {
          margin-top: 20px;
          padding-left: 18px;
          border-left: 3px solid #b89a5a;
          font-size: 17px;
          line-height: 1.9;
        }

        .ssf-about-redesign .credential-heading {
          margin-bottom: 16px;
          color: #173f2a;
          font-size: 17px;
          font-weight: 700;
        }

        .ssf-about-redesign .credential-specialisation {
          color: #26352c;
          font-weight: 600;
          line-height: 2;
        }

        .ssf-about-redesign .credential-training {
          display: block;
          margin-top: 18px;
          color: #53635a;
          font-size: 16px;
          line-height: 1.7;
        }

        .ssf-about-redesign .credential-affiliation {
          display: block;
          color: #b89a5a;
          font-size: 16px;
          font-weight: 800;
          line-height: 1.9;
        }

        .ssf-about-redesign .credential-divider {
          width: 100%;
          height: 1px;
          margin: 18px 0;
          background: rgba(184, 154, 90, 0.65);
        }

        .ssf-about-redesign .credential-other {
          color: #26352c;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.9;
        }

        /* Founder biography */

        .ssf-about-redesign .founder-biography {
          margin-top: 30px;
        }

        .ssf-about-redesign .founder-biography p {
          margin: 0 0 22px;
          color: #53635a;
          font-size: 18px;
          line-height: 1.9;
        }

        .ssf-about-redesign .founder-biography .institution-highlight {
          color: #b89a5a;
          font-weight: 800;
        }

        @media (max-width: 1000px) {
          .ssf-about-redesign .founder-profile {
            grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
            gap: 35px;
          }
        }

        @media (max-width: 800px) {
          .ssf-about-redesign {
            padding: 65px 22px;
          }

          .ssf-about-redesign .about-content {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 38px 32px;
            margin-bottom: 70px;
          }

          .ssf-about-redesign .about-intro-heading {
            padding: 0 0 26px;
            border-right: 0;
            border-bottom: 1px solid rgba(184, 154, 90, 0.55);
          }

          .ssf-about-redesign .about-intro-heading h2 {
            font-size: clamp(40px, 7vw, 52px);
          }

          .ssf-about-redesign .about-intro-copy p {
            font-size: 18px;
          }

          .ssf-about-redesign .founder-profile {
            grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
            gap: 28px;
          }

          .ssf-about-redesign .founder-profile-content h2 {
            font-size: clamp(34px, 5vw, 44px);
          }

          .ssf-about-redesign .founder-biography p {
            font-size: 17px;
          }
        }

        @media (max-width: 650px) {
          .ssf-about-redesign .ssf-case-stats {
            margin-bottom: 52px;
            padding: 23px 16px;
          }

          .ssf-about-redesign .ssf-case-stats-heading {
            margin-bottom: 16px;
            font-size: 27px;
          }

          .ssf-about-redesign .ssf-case-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          .ssf-about-redesign .ssf-case-item {
            display: grid;
            grid-template-columns: 92px minmax(0, 1fr);
            align-items: center;
            gap: 15px;
            padding: 14px 5px;
            text-align: left;
          }

          .ssf-about-redesign .ssf-case-item + .ssf-case-item {
            border-left: 0;
            border-top: 1px solid rgba(223, 189, 128, 0.28);
          }

          .ssf-about-redesign .ssf-case-number {
            margin: 0;
            font-size: 39px;
          }

          .ssf-about-redesign .ssf-case-label {
            font-size: 15px;
          }

          .ssf-about-redesign .ssf-founder-portrait {
            transform: none;
            transition: none;
            box-shadow: 5px 6px 0 #c8b17a,
                        8px 10px 0 rgba(23, 63, 42, 0.12),
                        0 10px 22px rgba(13, 47, 32, 0.15);
          }
        }

        @media (max-width: 600px) {
          .ssf-about-redesign {
            padding: 42px 15px;
          }

          .ssf-about-redesign .about-content {
            padding: 30px 22px;
            gap: 25px;
          }

          .ssf-about-redesign .about-intro-heading h2 {
            font-size: 39px;
          }

          .ssf-about-redesign .about-intro-copy p {
            font-size: 17px;
            line-height: 1.8;
          }

          .ssf-about-redesign .about-button {
            width: 100%;
          }

          .ssf-about-redesign .founder-profile {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .ssf-about-redesign .founder-image-wrapper {
            width: 100%;
            max-width: 380px;
            margin: 0 auto;
          }

          .ssf-about-redesign .founder-profile-content h2 {
            font-size: 39px;
          }

          .ssf-about-redesign .founder-biography p {
            font-size: 16px;
            line-height: 1.8;
          }
        }
      `}</style>

      <section id="about" className="about-section ssf-about-redesign">
        <div className="about-container">

          <div className="about-content">
            <div className="about-intro-heading">
              <p className="section-tag">ABOUT THE FOUNDATION</p>

              <h2>
                A Journey Towards
                <span> Inner Awareness</span>
              </h2>
            </div>

            <div className="about-intro-copy">
              <p>
                Science & Spirituality Foundation is a platform dedicated to
                exploring consciousness, spirituality, self-discovery and
                holistic wellbeing.
              </p>

              <p>
                Through different spiritual and complementary practices,
                individuals can explore their inner world, understand
                themselves more deeply and work towards personal growth.
              </p>

              <p>
                Our approach brings together traditional spiritual practices
                with curiosity, awareness and a thoughtful exploration of
                human consciousness.
              </p>

              <a href="#services" className="about-button">
                Explore Our Services
              </a>
            </div>
          </div>

          {/* SESSION COUNTERS */}
          <section
            className="ssf-case-stats"
            ref={statsRef}
            aria-labelledby="ssf-case-stats-heading"
          >
            <h2 id="ssf-case-stats-heading" className="ssf-case-stats-heading">
              Our Journey in Numbers
            </h2>

            <div className="ssf-case-grid">
              {sessionStats.map((stat) => (
                <div className="ssf-case-item" key={stat.label}>
                  <span className="ssf-case-number" aria-hidden="true">
                    {Math.round(stat.value * progress)}+
                  </span>
                  <span className="ssf-case-label">
                    <span className="ssf-case-sr-only">{stat.value}+ </span>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* FOUNDER PROFILE */}

          <div className="founder-profile">
            <div
              className="founder-image-wrapper"
              onPointerMove={tiltPortrait}
              onPointerLeave={resetPortrait}
              onPointerCancel={resetPortrait}
            >
              <div className="ssf-founder-portrait">
                <img
                  src={`${process.env.PUBLIC_URL}/founder-photo-website.jpg`}
                  alt="Pratyush Kumar Panigrahi - Founder, Science & Spirituality Foundation"
                  className="founder-image"
                />
              </div>
            </div>

            <div className="founder-profile-content">
              <p className="section-tag">MEET THE FOUNDER</p>

              <h2>
                Pratyush Kumar
                <span> Panigrahi</span>
              </h2>

              <p className="founder-title">
                Founder — Science & Spirituality Foundation
              </p>

              <div className="founder-credentials">
                <div className="credential-heading">
                  Professional Training & Credentials
                </div>

                <div className="credential-specialisation">
                  Past Life Regression Therapist
                  <br />
                  Transpersonal Hypnotherapist
                  <br />
                  Womb Regression Therapist
                </div>

                <div className="credential-training">
                  Professional training completed through <strong>SCL</strong>
                </div>

                <span className="credential-affiliation">
                  MNI USA Career Partner
                </span>

                <span className="credential-affiliation">
                  IPHM UK Accredited Training
                </span>

                <div className="credential-divider"></div>

                <div className="credential-other">
                  Reiki Master | Dowsing Practitioner | Fingerprint Analyst
                </div>
              </div>

              <div className="founder-biography">
                <p>
                  My work brings together different approaches to
                  consciousness, self-exploration, holistic wellbeing and
                  personal development. I am particularly interested in
                  understanding the relationship between the human mind,
                  inner experiences, behaviour and personal growth.
                </p>

                <p>
                  I completed my professional training in Past Life
                  Regression, Transpersonal Hypnotherapy and Womb Regression
                  through{" "}
                  <span className="institution-highlight">
                    Soul Conscious Lab
                  </span>
                  , an{" "}
                  <span className="institution-highlight">
                    MNI (USA) Career Partner
                  </span>{" "}
                  and{" "}
                  <span className="institution-highlight">
                    IPHM (UK) Accredited Training Institution
                  </span>
                  . This training has further shaped my interest in guided
                  inner exploration, self-awareness and the deeper dimensions
                  of human experience.
                </p>

                <p>
                  Through Science & Spirituality Foundation, my vision is to
                  create a space where scientific curiosity, spiritual
                  perspectives and personal experiences can be explored
                  together. I encourage individuals to remain curious, ask
                  meaningful questions, examine different perspectives and
                  develop their own understanding rather than blindly
                  accepting any particular belief.
                </p>
              </div>
            </div>
          </div>

          {/* MESSAGE FROM THE FOUNDER */}

          <div className="founder-message">
            <div className="founder-message-heading">
              <p className="section-tag">MESSAGE FROM THE FOUNDER</p>

              <h2>
                A Better Understanding
                <span> of Life</span>
              </h2>
            </div>

            <div className="founder-message-content">
              <p>
                I believe that every individual carries within themselves a
                unique combination of abilities, experiences, questions and
                possibilities.
              </p>

              <p>
                Our journey through life is not only about achieving external
                success. It is also about understanding who we are, why we
                think and behave the way we do, what gives our life meaning,
                and what potential lies within us.
              </p>

              <p>
                Science & Spirituality Foundation was created with the
                intention of providing a space for this exploration.
              </p>

              <p>
                Here, we bring together different approaches to personal
                development, healing, consciousness and self-exploration.
                Whether you are looking for greater inner balance, exploring
                spirituality, trying to understand recurring patterns,
                discovering your potential, or simply searching for a clearer
                direction in life, your journey begins with a question.
              </p>

              <p>
                I do not believe that there is one path that is right for
                everyone. Each person has to explore, experience and discover
                what resonates with them.
              </p>

              <p>
                My role is not to tell you who you are or what your life must
                become. My role is to provide guidance, tools and a space
                where you can explore yourself more deeply.
              </p>

              <p>
                I invite you to stay curious, ask meaningful questions, explore
                different perspectives and learn through your own experiences.
                Because every question we ask, every experience we reflect upon,
                and every discovery we make brings us closer to a better
                understanding of ourselves and of life.
              </p>

              <p className="founder-signature">
                — Pratyush Kumar Panigrahi
                <span>Founder, Science & Spirituality Foundation</span>
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default About;

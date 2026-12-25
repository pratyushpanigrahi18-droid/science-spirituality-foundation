import React, { useEffect, useRef, useState } from "react";

const galleryItems = [
  {
    image: "/ssf-inperson-session-01.webp",
    title: "In-Person Regression Session",
    alt: "Practitioner seated beside a reclining participant during a guided session",
    width: 863,
    height: 950,
  },
  {
    image: "/ssf-inperson-session-02.webp",
    title: "Individual Guided Regression",
    alt: "Practitioner guiding a participant seated in a reclining chair",
    width: 713,
    height: 950,
  },
  {
    image: "/ssf-online-session-01-blurred.webp",
    title: "Online Guided Regression",
    alt: "Online guided session with the participant's face blurred for privacy",
    width: 1400,
    height: 613,
  },
  {
    image: "/ssf-online-session-02-blurred.webp",
    title: "Individual Online Session",
    alt: "Remote guided session with a participant resting and their face blurred",
    width: 1400,
    height: 595,
  },
];

const reikiCertificate = {
  image: "/reiki-master-certificate.webp",
  title: "Master Reiki Healer Certificate",
  alt: "Master Reiki Healer certificate issued to Pratyush Kumar Panigrahi by Reiki Healing Foundation, Delhi",
  width: 1489,
  height: 1056,
};

const PhotoGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeItem =
    selectedImage === null
      ? null
      : selectedImage === galleryItems.length
      ? reikiCertificate
      : galleryItems[selectedImage];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedImage !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedImage === null && dialog.open) {
      dialog.close();
    }

    if (selectedImage !== null) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [selectedImage]);

  const closeImage = () => setSelectedImage(null);

  return (
    <main className="ssf-gallery-v2">
      <style>{`
        .ssf-gallery-v2 {
          width: 100%;
          background: #faf8f2;
          color: #26352c;
          padding: 36px 0 72px;
        }

        .ssf-gallery-v2 *,
        .ssf-gallery-v2 *::before,
        .ssf-gallery-v2 *::after {
          box-sizing: border-box;
        }

        .ssf-gallery-v2 .ssf-gallery-wrap {
          width: min(calc(100% - 80px), 1500px);
          margin: 0 auto;
        }

        /* Compact training and recognition section */
        .ssf-gallery-v2 .ssf-training-panel {
          display: grid;
          grid-template-columns: minmax(0, 34fr) minmax(0, 66fr);
          align-items: stretch;
          border-radius: 18px;
          overflow: hidden;
          background: #173d2c;
          box-shadow: 0 12px 34px rgba(13, 47, 32, 0.12);
        }

        .ssf-gallery-v2 .ssf-training-photo {
          position: relative;
          min-width: 0;
          aspect-ratio: 1 / 1;
          background: #e9e2d5;
          overflow: hidden;
        }

        .ssf-gallery-v2 .ssf-training-photo img {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
        }

        .ssf-gallery-v2 .ssf-training-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
          background: #173d2c;
          padding: clamp(30px, 4vw, 64px);
          color: #ffffff;
        }

        .ssf-gallery-v2 .ssf-training-eyebrow {
          margin: 0 0 15px;
          color: #dfbd80;
          font-size: 11px;
          font-weight: 700;
          line-height: 1.6;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }

        .ssf-gallery-v2 .ssf-training-copy h1 {
          margin: 0 0 18px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 3.2vw, 49px);
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: -0.5px;
          overflow-wrap: anywhere;
        }

        .ssf-gallery-v2 .ssf-training-copy h1 span {
          color: #dfbd80;
        }

        .ssf-gallery-v2 .ssf-training-description {
          margin: 0 0 24px;
          color: #f5f2e9;
          font-size: 17px;
          line-height: 1.75;
        }

        .ssf-gallery-v2 .ssf-recognition-label {
          margin: 0 0 13px;
          color: #f5f2e9;
          font-size: 14px;
          font-weight: 600;
        }

        .ssf-gallery-v2 .ssf-recognition {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          padding-top: 20px;
          border-top: 1px solid rgba(223, 189, 128, 0.36);
        }

        .ssf-gallery-v2 .ssf-recognition p {
          margin: 0;
          color: #dfbd80;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          line-height: 1.45;
        }

        .ssf-gallery-v2 .ssf-recognition strong {
          display: block;
          margin-bottom: 4px;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.2px;
        }

        /* Four session photographs */
        /* Reiki Master certificate */
        .ssf-gallery-v2 .ssf-reiki-certificate {
          display: grid;
          grid-template-columns: minmax(0, 56fr) minmax(0, 44fr);
          align-items: center;
          gap: clamp(24px, 4vw, 55px);
          width: 100%;
          margin: 32px 0 0;
          padding: clamp(20px, 3vw, 38px);
          border: 1px solid rgba(23, 63, 42, 0.14);
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 8px 24px rgba(13, 47, 32, 0.06);
        }

        .ssf-gallery-v2 .ssf-reiki-certificate-button {
          display: block;
          min-width: 0;
          width: 100%;
          padding: 0;
          margin: 0;
          background: #faf8f2;
          border: 1px solid #e2d8c4;
          border-radius: 10px;
          overflow: hidden;
          cursor: zoom-in;
          text-align: center;
          color: #173d2c;
        }

        .ssf-gallery-v2 .ssf-reiki-certificate-button:focus-visible {
          outline: 3px solid #b89a5a;
          outline-offset: 3px;
        }

        .ssf-gallery-v2 .ssf-reiki-certificate-button img {
          display: block;
          width: 100%;
          height: auto;
          max-width: 100%;
          object-fit: contain;
        }

        .ssf-gallery-v2 .ssf-reiki-view {
          display: block;
          padding: 11px 12px;
          color: #173d2c;
          font-weight: 600;
          font-size: 14px;
        }

        .ssf-gallery-v2 .ssf-reiki-copy {
          min-width: 0;
          padding: 8px 0;
          overflow-wrap: break-word;
        }

        .ssf-gallery-v2 .ssf-reiki-copy h2 {
          margin: 0 0 13px;
          color: #173d2c;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(29px, 3.3vw, 45px);
          font-weight: 500;
          line-height: 1.2;
        }

        .ssf-gallery-v2 .ssf-reiki-issuer {
          margin: 0 0 12px;
          color: #80652f;
          font-size: clamp(16px, 1.7vw, 20px);
          font-weight: 700;
          line-height: 1.5;
        }

        .ssf-gallery-v2 .ssf-reiki-description {
          margin: 0;
          color: #55645a;
          font-size: 16px;
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .ssf-gallery-v2 .ssf-reiki-certificate {
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }

          .ssf-gallery-v2 .ssf-reiki-copy {
            padding: 0 0 5px;
          }
        }

        @media (max-width: 760px) {
          .ssf-gallery-v2 .ssf-reiki-certificate {
            margin-top: 24px;
            padding: 13px;
            border-radius: 13px;
          }

          .ssf-gallery-v2 .ssf-reiki-copy {
            padding: 5px 4px 10px;
          }

          .ssf-gallery-v2 .ssf-reiki-copy h2 {
            font-size: 29px;
          }

          .ssf-gallery-v2 .ssf-reiki-description {
            font-size: 15px;
          }
        }

        .ssf-gallery-v2 .ssf-session-section {
          margin-top: 58px;
        }

        .ssf-gallery-v2 .ssf-session-intro {
          max-width: 650px;
          margin: 0 auto 30px;
          text-align: center;
        }

        .ssf-gallery-v2 .ssf-session-intro h2 {
          margin: 0;
          color: #173d2c;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(29px, 3.4vw, 42px);
          font-weight: 500;
          line-height: 1.2;
        }

        .ssf-gallery-v2 .ssf-session-intro p {
          margin: 12px 0 0;
          color: #55645a;
          font-size: 15px;
          line-height: 1.65;
        }

        .ssf-gallery-v2 .ssf-session-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          max-width: 1500px;
          margin: 0 auto;
        }

        .ssf-gallery-v2 .ssf-session-card {
          min-width: 0;
          margin: 0;
          overflow: hidden;
          border: 1px solid #e2e4dc;
          border-radius: 14px;
          background: #ffffff;
          box-shadow: 0 7px 22px rgba(13, 47, 32, 0.06);
        }

        .ssf-gallery-v2 .ssf-session-button {
          display: block;
          width: 100%;
          padding: 0;
          margin: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          color: inherit;
          cursor: zoom-in;
          text-align: left;
        }

        .ssf-gallery-v2 .ssf-session-button:focus-visible,
        .ssf-gallery-v2 .ssf-lightbox-close:focus-visible {
          outline: 3px solid #b89a5a;
          outline-offset: -4px;
        }

        .ssf-gallery-v2 .ssf-session-media {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 1.12 / 1;
          max-height: 560px;
          background: #eeece5;
          overflow: hidden;
        }

        .ssf-gallery-v2 .ssf-session-card.is-online .ssf-session-media {
          aspect-ratio: 2.2 / 1;
          background: #18271e;
        }

        .ssf-gallery-v2 .ssf-session-media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
        }

        .ssf-gallery-v2 .ssf-session-caption {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-width: 0;
          min-height: 90px;
          gap: 10px;
          padding: 17px 21px;
        }

        .ssf-gallery-v2 .ssf-session-title {
          display: block;
          min-width: 0;
          color: #173d2c;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(18px, 2vw, 23px);
          line-height: 1.35;
          overflow-wrap: anywhere;
        }

        .ssf-gallery-v2 .ssf-enlarge {
          display: grid;
          place-items: center;
          flex: 0 0 34px;
          height: 34px;
          border: 1px solid rgba(23, 63, 42, 0.19);
          border-radius: 50%;
          color: #173d2c;
          font-size: 22px;
          line-height: 1;
          transition: background 160ms ease, color 160ms ease;
        }

        .ssf-gallery-v2 .ssf-session-button:hover .ssf-enlarge {
          background: #173d2c;
          color: #ffffff;
        }

        /* Accessible native image lightbox */
        .ssf-gallery-v2 .ssf-gallery-dialog {
          position: fixed;
          inset: 0;
          width: min(calc(100% - 32px), 1150px);
          max-width: none;
          max-height: calc(100vh - 32px);
          margin: auto;
          padding: 16px;
          overflow: auto;
          border: 0;
          border-radius: 14px;
          background: #102a1d;
          color: #ffffff;
        }

        .ssf-gallery-v2 .ssf-gallery-dialog::backdrop {
          background: rgba(8, 18, 13, 0.92);
        }

        .ssf-gallery-v2 .ssf-lightbox-inner {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .ssf-gallery-v2 .ssf-lightbox-frame {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          width: 100%;
        }

        .ssf-gallery-v2 .ssf-lightbox-frame img {
          display: block;
          max-width: 100%;
          max-height: 75vh;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 6px;
        }

        .ssf-gallery-v2 .ssf-lightbox-caption {
          margin: 12px 0 0;
          padding: 0 40px;
          color: #f0dfb9;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 20px;
          text-align: center;
        }

        .ssf-gallery-v2 .ssf-lightbox-close {
          position: absolute;
          top: 5px;
          right: 5px;
          z-index: 2;
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.55);
          border-radius: 50%;
          background: #173d2c;
          color: #ffffff;
          font-size: 27px;
          line-height: 1;
          cursor: pointer;
        }

        /* Tablet: centre the certificate and preserve its natural proportions. */
        @media (max-width: 900px) {
          .ssf-gallery-v2 .ssf-gallery-wrap {
            width: calc(100% - 40px);
            max-width: 100%;
            min-width: 0;
          }

          .ssf-gallery-v2 .ssf-training-panel {
            grid-template-columns: minmax(0, 1fr);
          }

          .ssf-gallery-v2 .ssf-training-photo {
            display: flex;
            justify-content: center;
            width: 100%;
            height: auto;
            aspect-ratio: auto;
          }

          .ssf-gallery-v2 .ssf-training-photo img {
            position: static;
            display: block;
            width: 100%;
            max-width: 420px;
            height: auto;
            max-height: none;
            aspect-ratio: auto 3 / 4;
            object-fit: contain;
          }

          .ssf-gallery-v2 .ssf-training-copy {
            padding: 30px;
          }

          .ssf-gallery-v2 .ssf-training-copy h1 {
            font-size: clamp(28px, 4.5vw, 39px);
          }

          .ssf-gallery-v2 .ssf-session-grid {
            gap: 18px;
          }

          .ssf-gallery-v2 .ssf-session-caption {
            padding: 14px;
          }
        }

        /* Phones: one column, full-width images, no artificial image cropping. */
        @media (max-width: 760px) {
          .ssf-gallery-v2 {
            width: 100%;
            max-width: 100%;
            min-width: 0;
            padding: 18px 0 42px;
          }

          .ssf-gallery-v2 .ssf-gallery-wrap {
            width: calc(100% - 24px);
          }

          .ssf-gallery-v2 .ssf-training-panel {
            border-radius: 13px;
          }

          .ssf-gallery-v2 .ssf-training-copy {
            padding: 24px 18px 26px;
          }

          .ssf-gallery-v2 .ssf-training-eyebrow {
            font-size: 10px;
            letter-spacing: 1.3px;
            margin-bottom: 12px;
          }

          .ssf-gallery-v2 .ssf-training-copy h1 {
            font-size: clamp(26px, 6.7vw, 34px);
            line-height: 1.2;
            overflow-wrap: break-word;
          }

          .ssf-gallery-v2 .ssf-training-description {
            font-size: 15px;
            line-height: 1.7;
            margin-bottom: 20px;
            overflow-wrap: break-word;
          }

          .ssf-gallery-v2 .ssf-recognition-label {
            margin-bottom: 10px;
            font-size: 14px;
          }

          .ssf-gallery-v2 .ssf-recognition {
            gap: 12px;
            padding-top: 15px;
          }

          .ssf-gallery-v2 .ssf-recognition p {
            font-size: 16px;
            overflow-wrap: break-word;
          }

          .ssf-gallery-v2 .ssf-session-section {
            margin-top: 34px;
          }

          .ssf-gallery-v2 .ssf-session-intro {
            margin-bottom: 22px;
            padding: 0 8px;
          }

          .ssf-gallery-v2 .ssf-session-intro h2 {
            font-size: clamp(27px, 6vw, 34px);
          }

          .ssf-gallery-v2 .ssf-session-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 20px;
            max-width: 520px;
          }

          .ssf-gallery-v2 .ssf-session-card,
          .ssf-gallery-v2 .ssf-session-button {
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }

          .ssf-gallery-v2 .ssf-session-media,
          .ssf-gallery-v2 .ssf-session-card.is-online .ssf-session-media {
            width: 100%;
            height: auto;
            max-height: none;
            aspect-ratio: auto;
          }

          .ssf-gallery-v2 .ssf-session-media img {
            width: 100%;
            max-width: 100%;
            height: auto;
            max-height: none;
            object-fit: contain;
          }

          .ssf-gallery-v2 .ssf-session-caption {
            min-height: 0;
            padding: 15px 14px;
          }

          .ssf-gallery-v2 .ssf-session-title {
            font-size: 19px;
            overflow-wrap: break-word;
          }

          .ssf-gallery-v2 .ssf-gallery-dialog {
            width: calc(100% - 20px);
            max-height: calc(100vh - 20px);
            max-height: calc(100dvh - 20px);
            padding: 10px;
          }

          .ssf-gallery-v2 .ssf-lightbox-frame img {
            max-height: 70vh;
            max-height: 70dvh;
            max-width: 100%;
          }

          .ssf-gallery-v2 .ssf-lightbox-caption {
            padding: 0 6px;
            font-size: 17px;
          }
        }

        @media (max-width: 380px) {
          .ssf-gallery-v2 .ssf-recognition {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ssf-gallery-v2 .ssf-enlarge {
            transition: none;
          }
        }
      `}</style>

      <div className="ssf-gallery-wrap">
        <section className="ssf-training-panel" aria-label="Professional training and recognition">
          <div className="ssf-training-photo">
            <img
              src="/gallery-hero-certificate.webp"
              alt="Pratyush receiving his professional training certificate with his trainer"
              loading="eager"
            />
          </div>

          <div className="ssf-training-copy">
            <p className="ssf-training-eyebrow">
              Professional Training &amp; Recognition
            </p>

            <h1>
              Professional Training at <span>Soul Consciousness Lab</span>
            </h1>

            <p className="ssf-training-description">
              Pratyush Kumar Panigrahi completed his professional training
              in Past Life Regression (PLR), Womb Regression and Age Regression
              through Soul Consciousness Lab (SCL).
            </p>

            <p className="ssf-recognition-label">
              Soul Consciousness Lab (SCL) is:
            </p>

            <div className="ssf-recognition">
              <p>
                <strong>MNI USA</strong>
                Career Partner
              </p>
              <p>
                <strong>IPHM UK</strong>
                Recognised Training Institute
              </p>
            </div>
          </div>
        </section>

        <section
          className="ssf-reiki-certificate"
          aria-labelledby="ssf-reiki-certificate-heading"
        >
          <button
            type="button"
            className="ssf-reiki-certificate-button"
            onClick={() => setSelectedImage(galleryItems.length)}
            aria-label="Enlarge Master Reiki Healer certificate"
          >
            <img
              src={reikiCertificate.image}
              alt={reikiCertificate.alt}
              width={reikiCertificate.width}
              height={reikiCertificate.height}
              loading="lazy"
              decoding="async"
            />
            <span className="ssf-reiki-view">View certificate +</span>
          </button>

          <div className="ssf-reiki-copy">
            <h2 id="ssf-reiki-certificate-heading">Master Reiki Healer</h2>
            <p className="ssf-reiki-issuer">Reiki Healing Foundation, Delhi</p>
            <p className="ssf-reiki-description">
              Certified in the 3rd Level of the Reiki Healing System.
            </p>
          </div>
        </section>

        <section className="ssf-session-section" aria-labelledby="ssf-sessions-heading">
          <div className="ssf-session-intro">
            <h2 id="ssf-sessions-heading">Glimpses of Our Sessions</h2>
            <p>
              Moments from our in-person and online guided regression sessions.
            </p>
          </div>

          <div className="ssf-session-grid">
            {galleryItems.map((item, index) => (
              <article
                key={item.image}
                className={`ssf-session-card ${index >= 2 ? "is-online" : ""}`}
              >
                <button
                  type="button"
                  className="ssf-session-button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Enlarge ${item.title}`}
                >
                  <span className="ssf-session-media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>

                  <span className="ssf-session-caption">
                    <span className="ssf-session-title">{item.title}</span>
                    <span className="ssf-enlarge" aria-hidden="true">+</span>
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>

      <dialog
        ref={dialogRef}
        className="ssf-gallery-dialog"
        aria-label={activeItem?.title || "Session photograph"}
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
        onClose={closeImage}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeImage();
        }}
      >
        {activeItem && (
          <div className="ssf-lightbox-inner">
            <button
              type="button"
              className="ssf-lightbox-close"
              onClick={closeImage}
              aria-label="Close photograph"
            >
              ×
            </button>

            <div className="ssf-lightbox-frame">
              <img src={activeItem.image} alt={activeItem.alt} />
            </div>

            <p className="ssf-lightbox-caption">{activeItem.title}</p>
          </div>
        )}
      </dialog>
    </main>
  );
};

export default PhotoGallery;

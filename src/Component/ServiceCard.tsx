import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  link: string;
}

const servicePhotos: Record<string, string> = {
  "past life regression": "/plr-service-card.webp",
  "reiki healing": "/reiki-session.webp",
};

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  link,
}) => {
  const serviceName = title.trim().toLowerCase();
  const photo = servicePhotos[serviceName];

  const isReiki = serviceName === "reiki healing";

  if (photo) {
    return (
      <article className="service-card photo-service-card">
        <a
          href={link}
          className="photo-service-card-link"
          aria-label={`Explore ${title}`}
        >
          <img
            src={photo}
            alt={`${title} at Science & Spirituality Foundation`}
            className="photo-service-card-image"
            loading="lazy"
            style={
              isReiki
                ? {
                    objectFit: "cover",
                    objectPosition: "14% 50%",
                  }
                : undefined
            }
          />

          <h3 className="photo-service-card-title">
            {title}
          </h3>
        </a>
      </article>
    );
  }

  return (
    <article className="service-card">
      <div className="service-card-icon">✦</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <a href={link} className="service-card-link">
        Learn More
        <span>→</span>
      </a>
    </article>
  );
};

export default ServiceCard;

import React from "react";
import styles from "./Card.module.css";

interface CardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  species?: string;
  status?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  species,
  status,
  onClick,
}) => {
  return (
    <div className={styles.cardContainer} onClick={onClick}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className={styles.cardImage}
        />
      )}
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        {description && (
          <p className={styles.cardDescription}>{description}</p>
        )}
        {species && (
          <p className={styles.cardDescription} style={{ marginBottom: '4px' }}>
            Species: {species}
          </p>
        )}
        {status && (
          <span
            className={`${styles.badge} ${status === 'Alive'
                ? styles.badgeSuccess
                : status === 'Dead'
                  ? styles.badgeDanger
                  : styles.badgeSecondary
              }`}
          >
            {status}
          </span>
        )}
      </div>
    </div>
  );
};

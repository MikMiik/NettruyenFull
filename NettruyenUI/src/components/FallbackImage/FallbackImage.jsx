import React, { useState } from "react";
import styles from "./FallbackImage.module.scss";
import placeholder from "../../assets/placeholder.svg";

const FallbackImage = ({ src, alt, fallback, className = "", ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={`${styles.fallbackImage} ${className}`}
      onError={() => setImgSrc(fallback || placeholder)}
      {...props}
    />
  );
};

export default FallbackImage;

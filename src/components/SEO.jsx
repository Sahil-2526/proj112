// src/components/SEO.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url }) => {
  const siteTitle = "Ahouba 2026 | IIIT Manipur Tech Fest";
  const defaultDescription = "Ahouba 2026 is the annual technical festival of IIIT Manipur. Join us for Hackathons, Esports, Coding challenges, and workshops.";
  const defaultKeywords = "Ahouba, IIIT Manipur, Tech Fest, Hackathon, Coding, Esports, Manipur Events";
  const defaultImage = "/og-image.jpg"; // You should add a preview image in your public folder
  const siteUrl = "https://ahouba.com";

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{title ? `${title} | Ahouba 2026` : siteTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <link rel="canonical" href={url ? `${siteUrl}${url}` : siteUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta property="og:title" content={title || siteTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={image || defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta name="twitter:title" content={title || siteTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={image || defaultImage} />
    </Helmet>
  );
};

export default SEO;
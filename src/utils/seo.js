import { restaurantData } from '../data/restaurantData';
import { faqItems } from '../data/faqData';

export const getRestaurantJsonLd = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://dparkzrestaurant.com/#restaurant",
    "name": restaurantData.name,
    "image": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000",
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000"
    ],
    "telePhone": restaurantData.phone,
    "email": restaurantData.email,
    "priceRange": "₹200 - ₹800",
    "menu": "https://dparkzrestaurant.com/menu",
    "servesCuisine": [
      "Biryani",
      "South Indian",
      "Indo-Chinese",
      "Tandoori",
      "Asian",
      "Desserts",
      "Smoothies"
    ],
    "acceptsReservations": "True",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": restaurantData.address.street,
      "addressLocality": restaurantData.address.city,
      "addressRegion": restaurantData.address.state,
      "postalCode": restaurantData.address.pincode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": restaurantData.coordinates.latitude,
      "longitude": restaurantData.coordinates.longitude
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "11:30",
        "closes": "23:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "1482",
      "bestRating": "5",
      "worstRating": "1"
    },
    "sameAs": [
      restaurantData.socials.instagram,
      restaurantData.socials.facebook,
      restaurantData.socials.google
    ]
  };
};

export const getFaqJsonLd = () => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
};

export const getBreadcrumbJsonLd = (pageName) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://dparkzrestaurant.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": pageName,
        "item": `https://dparkzrestaurant.com/${pageName.toLowerCase().replace(/\s+/g, '-')}`
      }
    ]
  };
};

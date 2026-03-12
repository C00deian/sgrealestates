function unsplash(path, width, height) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${width}&h=${height}`;
}

export const sharedMapSrc =
  "https://maps.google.com/maps?q=697%20Hilltop%20Street,%20Springfield,%20MA,%20USA&t=&z=13&ie=UTF8&iwloc=&output=embed";

export const aboutPage = {
  intro: {
    title: "About SG Real Estates",
    description:
      "Your trusted partner in property sales and purchases, dedicated to helping you find your perfect home or investment.",
    button: "Explore",
    images: [
      {
        src: unsplash("photo-1554043240-4160b973b5c9", 800, 928),
        alt: "A modern multi-story glass building with balconies extends along an urban street, displaying a sign about upcoming condominium availability. Several people are walking on the adjacent sidewalk, some with dogs, and new construction seems underway. The sky is partly cloudy, and surrounding buildings indicate a dense city setting.",
      },
      {
        src: unsplash("photo-1695058742542-5a00fd871eeb", 800, 928),
        alt: "A tall residential building with multiple floors and balconies, set against a clear blue sky. The structure is flanked by lush green trees. At the foreground, a retail space is available for lease, with visible signs advertising it. Several vehicles, including vans and cars, are parked along the street, and a pedestrian walks nearby.",
      },
    ],
  },
  testimonial: {
    image: {
      src: unsplash("photo-1465322625814-2c183694898c", 1224, 928),
      alt: "An aerial view of a large estate surrounded by lush greenery and trees. The property features a red-roofed house, a manicured lawn, a driveway with several cars parked, and a tennis court. The estate is surrounded by a dense forest, providing a secluded and tranquil atmosphere.",
    },
    quote:
      "SG Real Estates made my property sale seamless and stress-free. Highly recommend their professional services!",
    author: "John Doe",
    badge: {
      src: unsplash("photo-1615827249629-95f9f835e6a6", 96, 96),
      alt: "A roadside scene featuring a garage sale sign planted on a patch of green grass. The sign provides details about the sale, including the address and timings. In the background, a road with clear lane markings is visible, along with a white car parked or moving parallel to it. Trees line the other side of the road, and the environment appears to be a suburban or residential area.",
    },
  },
  highlights: {
    title: "Real Estate",
    description: "We specialize in property sale and purchase services.",
    cards: [
      {
        title: "Property Listings",
        description: "Explore our diverse range of available properties.",
        image: unsplash("photo-1659858358968-2b588aa315ef", 1006, 720),
        alt: "An aerial view of a modern architectural estate, featuring multiple buildings with green rooftops and a central courtyard. The estate is surrounded by lush greenery and palm trees, and the pathways are neatly arranged. There are manicured lawns and landscaped gardens throughout the property.",
      },
      {
        title: "Client Testimonials",
        description: "Hear from our satisfied clients about their experiences.",
        image: unsplash("photo-1621983209342-ebf870427308", 1006, 720),
        alt: "A newly built two-story semi-detached house with a red brick facade and white-framed windows under a clear blue sky. The house features a tiled roof and a front garden area with small shrubs. A paved driveway leads up to the entrance, and another house is partially visible in the background.",
      },
      {
        title: "Market Insights",
        description: "Stay updated with the latest real estate trends.",
        image: unsplash("photo-1593321706583-6a76bdbee0f1", 1006, 720),
        alt: "A luxurious beachfront property with a large, elegant building set behind a pristine sandy beach. Palm trees and small thatched structures provide shade along the shoreline. The sea in the foreground is calm and blue, contrasting with the light-colored architecture of the estate.",
      },
      {
        title: "Contact Us",
        description: "Get in touch for personalized real estate assistance.",
        image: unsplash("photo-1600585154363-67eb9e2e2099", 1006, 720),
        alt: "A modern two-story house with a sleek, black upper facade and a wooden lower section. Large vertical windows allow warm light to shine through, creating a welcoming atmosphere. The property is surrounded by trees and has a neatly maintained lawn and stone pathway leading to the entrance.",
      },
    ],
  },
};

export const propertiesPage = {
  heroListings: {
    title: "New Listing",
    description: "Explore our latest properties for sale and purchase.",
    groups: [
      [
        {
          title: "Luxury Villa Listing",
          description: "Stunning villa with modern amenities and beautiful views.",
          price: "500$",
          action: "View",
          image: unsplash("photo-1602610599135-5d55c2ec92ec", 800, 768),
          alt: "A weathered brick building facade features an artistic mural on its garage door, depicting a busy scene in greyscale. Vines grow over the white wall and the old wooden door in the center, providing a touch of greenery. An old, faded sign above the mural reads 'Real Estate.' The setting is illuminated by sunlight.",
        },
        {
          title: "Charming Family Home",
          description: "Cozy home perfect for families with spacious backyard.",
          price: "300$",
          action: "Explore",
          image: unsplash("photo-1563593047639-972f98366493", 796, 768),
          alt: "A window with black framing has the word 'SALE' written in bold, white capital letters on its glass. The background shows a blurred interior and exterior environment, possibly of a store or commercial building.",
        },
        {
          title: "Modern Apartment Space",
          description: "Stylish apartment located in the heart of the city.",
          price: "400$",
          action: "Inquire",
          image: unsplash("photo-1542337663866-d1bc4ed76935", 800, 768),
          alt: "An old, weathered, two-story building with peeling paint and boarded-up windows. The facade has signs of neglect, with a prominent 'SALE' sign painted on it. The structure seems to have been a market or general store in the past, as indicated by faded signage at the top. The area around the building is quiet, with a mountainous landscape visible in the background.",
        },
      ],
      [
        {
          title: "Spacious Commercial Property",
          description: "Ideal location for businesses with high foot traffic.",
          price: "800$",
          action: "Contact",
          image: unsplash("photo-1621365655700-2676c72328ae", 800, 768),
          alt: "A worn-out facade of a building with a variety of mismatched windows and materials. The surfaces show signs of rust and weathering, with some windows featuring metal grilles and others partially boarded up. A 'for sale' sign with contact information is visible on one of the sections.",
        },
        {
          title: "Beautiful Beachfront Condo",
          description: "Enjoy ocean views and luxury living in this condo.",
          price: "600$",
          action: "Buy",
          image: unsplash("photo-1703489582009-898ea7c1e62f", 800, 768),
          alt: "A nighttime scene featuring a large billboard displaying various real estate project logos and names. The billboard includes logos for 'Khang Dien,' 'The Classia,' 'Safira,' 'Mega Residences,' and 'Mega Ruby.' The setting is outdoors with a streetlight illuminating part of the billboard, and an apartment building is visible in the background. Palm trees and street signs are present in the foreground.",
        },
        {
          title: "Elegant Townhouse Design",
          description: "Perfectly designed townhouse in a quiet neighborhood setting.",
          price: "350$",
          action: "Check",
          image: unsplash("photo-1654702330584-c95d0894e0a8", 800, 768),
          alt: "A two-story building with a yellow facade and blue shutters, featuring a real estate agency on the ground floor called Espaces Atypiques. A person is leaning out of an open window on the upper floor. There are parked cars in front of the building under a clear blue sky.",
        },
      ],
    ],
  },
  gallery: {
    title: "Properties",
    description: "Explore our diverse listings for property sale and purchase.",
    heroImage: {
      src: unsplash("photo-1566594298145-859205364ce1", 2036, 1088),
      alt: "A blue-toned building facade with a window featuring a double-paned style and a yellow sign that reads 'DE VÂNZARE 0268-411722'. Yellow gas pipes run along the wall into two square utility boxes.",
    },
    thumbnails: [
      {
        src: unsplash("photo-1616715722134-ad554cf05503", 388, 404),
        alt: "A row of three connected buildings, each with distinct architectural styles. The central building is painted bright green with a sign indicating a location for lease. It has four windows, and graffiti is visible at the top. To the left is a red brick building with two recessed windows, while the right building is white with a display window featuring a 'SALE' sign. A street runs in front of the buildings with a visible sidewalk.",
      },
      {
        src: unsplash("photo-1619805295416-63de8355bf41", 388, 404),
        alt: "A tall, modern skyscraper with a sleek, geometric design features numerous windows and balconies. The foreground displays a sign advertising luxury penthouse suites with information on sales and rentals. Several small trees and flagpoles are lined up on the terrace, adding a touch of greenery to the urban setting.",
      },
      {
        src: unsplash("photo-1615827202701-d8b1814a6e0f", 388, 404),
        alt: "A residential neighborhood setting with a lawn and a pink sign indicating a garage sale. The sign is situated near a mailbox labeled '119' and a concrete pavement. A red pickup truck is parked in front of a house in the background.",
      },
      {
        src: unsplash("photo-1541806631522-7a6c17387462", 388, 404),
        alt: "An aerial view of a luxury waterfront property with a contemporary architectural style featuring geometric shapes and a terracotta-colored roof. A sleek white boat navigates the adjacent dark green water. A rectangular swimming pool is visible in the backyard, surrounded by palm trees and a patio.",
      },
      {
        src: unsplash("photo-1464140361260-ce42e067e32b", 388, 404),
        alt: "A large, modern house with white walls and red accents, featuring a balcony and several large windows. Palm trees and well-kept landscaping enhance the property, which has a driveway leading to a garage. The sky is clear and the sun casts shadows on the grass lawn.",
      },
    ],
  },
  details: {
    title: "Property Listings",
    description:
      "Discover our extensive range of properties for sale and purchase in prime locations. Your dream home is just a click away.",
    labelOne: "Locations",
    valueOne: "123 Real Estate Ave",
    labelTwo: "Hours",
    valueTwo: "9 AM - 5 PM",
  },
};

export const contactPage = {
  hero: {
    title: "Contact Us",
    description: "Get in touch for property sale and purchase inquiries today.",
    background:
      "https://images.unsplash.com/photo-1563320816-f780153d816f?auto=format&fit=crop&w=1920",
    form: {
      successMessage: "Thank you for your message",
      fields: [
        {
          label: "Your First Name",
          name: "firstName",
          placeholder: "Enter your first name",
          required: false,
          type: "text",
        },
        {
          label: "Your Email Address*",
          name: "email",
          placeholder: "Enter your email address",
          required: true,
          type: "email",
        },
        {
          label: "Your Message*",
          name: "message",
          placeholder: "Type your message here",
          required: true,
          type: "textarea",
        },
      ],
      button: "Submit Your Inquiry",
    },
  },
  details: {
    title: "Contact Us",
    description:
      "Reach out to SG Real Estates for all your property sale and purchase inquiries. We are here to assist you with your real estate needs.",
    labelOne: "Location",
    valueOne: "123 Main Street, City",
    labelTwo: "Hours",
    valueTwo: "9 AM - 5 PM",
  },
};

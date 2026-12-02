export const COMPANY = {
  name: 'MARKETING KARWAO',
  tagline: 'Your Identity, Our Quality!',
  subtitle: 'Your Complete Printing, Advertising & Branding Partner',
  phone: '9682240020',
  phoneFormatted: '+91 9682240020',
  whatsappUrl: 'https://wa.me/919682240020',
  website: 'www.marketingkarwao.com',
  address: 'Bandha Road, Near Azmi Digital, Faizullaganj, Lucknow, Uttar Pradesh – 226020',
  shortAddress: 'Bandha Road, Near Azmi Digital, Faizullaganj, Lucknow – 226020',
  hours: '11:00 AM – 7:00 PM',
  intro:
    'Marketing Karwao helps businesses, schools, hospitals, retailers and organizations build a strong brand identity through quality printing, customized promotional products and advertising solutions.',
  introSub:
    'From visiting cards to large-format advertising, corporate gifts to customized branding materials – we bring all your marketing and printing requirements under one roof.',
  mission:
    'To make professional printing and branding solutions accessible to every business through quality products, creative ideas and customer-focused service.',
  vision:
    'To become a trusted destination for printing, advertising and promotional branding solutions across India.',
  commitment:
    "At Marketing Karwao, we understand that every printed product represents your brand. That's why we focus on quality, presentation and customer satisfaction. Our goal is simple: to help your business look professional, promote effectively and create a lasting impression.",
};

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  accent: string;
  image: string;
  description: string;
  items: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'printing',
    number: '01',
    title: 'Printing Services',
    accent: '#FF6838',
    image: '/images/products/visiting-cards.jpg',
    description:
      'Precision offset and digital printing for everyday business stationery, marketing collateral, and custom cards.',
    items: [
      'Visiting Cards',
      'Letterheads',
      'Pamphlets & Flyers',
      'Brochures & Catalogues',
      'Posters & Banners',
      'Bill Books & Notepads',
      'Stickers & Labels',
      'ID Cards',
      'Wedding Invitation Cards',
      'Calendars & Diaries',
    ],
  },
  {
    id: 'outdoor',
    number: '02',
    title: 'Outdoor Advertising',
    accent: '#7954C8',
    image: '/images/products/led-board.jpg',
    description:
      'High-visibility signage, illuminated boards, and transit branding engineered to capture attention day and night.',
    items: [
      'Sunpack Board Printing',
      'Flex Printing',
      'LED Boards & LED Boxes',
      'Glow Sign Boards',
      'Acrylic Boards',
      'One Way Vision Stickers',
      'Vinyl Printing',
      'Roll-up Standees',
      'Promotional Tables',
      'E-Rickshaw Branding',
    ],
  },
  {
    id: 'gifting',
    number: '03',
    title: 'Corporate Gifting & Promotional Products',
    accent: '#FF6838',
    image: '/images/products/printed-tshirt.jpg',
    description:
      'Memorable, logo-customized merchandise and executive gifts that keep your brand in your clients’ hands.',
    items: [
      'Customized Metal Keyrings',
      'Acrylic Keyrings',
      'Promotional Umbrellas',
      'Customized Mugs',
      'Printed T-Shirts',
      'Promotional Pens',
      'Customized Bottles',
      'Corporate Gift Items',
      'Lanyards & Badges',
    ],
  },
  {
    id: 'school',
    number: '04',
    title: 'School & Institutional Printing',
    accent: '#7954C8',
    image: '/images/products/brochures.jpg',
    description:
      'Dedicated institutional printing solutions tailored for schools, colleges, coaching centres, and academies.',
    items: [
      'School Diaries',
      'School Calendars',
      'Admission Promotional Boards',
      'Student ID Cards',
      'School Brochures',
      'Certificates',
      'Report Files',
      'Promotional Materials',
    ],
  },
  {
    id: 'branding',
    number: '05',
    title: 'Customized Branding Solutions',
    accent: '#FF6838',
    image: '/images/products/packaging-stickers.jpg',
    description:
      'End-to-end visual identity implementation across spaces, packaging, events, and retail storefronts.',
    items: [
      'Logo-Based Product Printing',
      'Business Promotion Materials',
      'Event Branding',
      'Shop Branding',
      'Office Branding',
      'Product Packaging Stickers',
    ],
  },
];

export interface ProductItem {
  id: string;
  name: string;
  category: 'Printing' | 'Outdoor' | 'Corporate Gifting' | 'Institutional' | 'Branding';
  tag: string;
  image: string;
  description: string;
  minOrder: string;
  customizable: boolean;
}

export const PRODUCTS_CATALOGUE: ProductItem[] = [
  {
    id: 'visiting-cards',
    name: 'Premium Visiting Cards',
    category: 'Printing',
    tag: 'Bestseller',
    image: '/images/products/visiting-cards.jpg',
    description:
      'Matte, gloss, velvet lamination, spot UV, and textured business cards that leave an unforgettable first impression.',
    minOrder: '100+ pcs',
    customizable: true,
  },
  {
    id: 'printed-tshirts',
    name: 'Custom Printed T-Shirts',
    category: 'Corporate Gifting',
    tag: 'Studio Favorite',
    image: '/images/products/printed-tshirt.jpg',
    description:
      'High-definition DTF, sublimation, and screen-printed apparel for teams, events, and brand merchandise.',
    minOrder: '10+ pcs',
    customizable: true,
  },
  {
    id: 'custom-mugs',
    name: 'Customized Coffee Mugs',
    category: 'Corporate Gifting',
    tag: 'Corporate Gift',
    image: '/images/products/custom-mug.jpg',
    description:
      'Matte black, ceramic white, and magic mugs with crisp logo & artwork printing for gifting and daily desk branding.',
    minOrder: '12+ pcs',
    customizable: true,
  },
  {
    id: 'custom-bottles',
    name: 'Customized Water Bottles',
    category: 'Corporate Gifting',
    tag: 'Executive',
    image: '/frames/merchandise/ezgif-frame-001.jpg',
    description:
      'Insulated stainless steel and sipper bottles featuring laser engraving or full-color UV brand printing.',
    minOrder: '12+ pcs',
    customizable: true,
  },
  {
    id: 'led-boards',
    name: 'LED & Glow Sign Boards',
    category: 'Outdoor',
    tag: 'High Visibility',
    image: '/images/products/led-board.jpg',
    description:
      'Weather-resistant illuminated LED letter boards, acrylic 3D boxes, and backlit glow signs for storefronts.',
    minOrder: 'Custom Size',
    customizable: true,
  },
  {
    id: 'flex-sunpack',
    name: 'Flex, Standees & Sunpack Boards',
    category: 'Outdoor',
    tag: 'Campaign Ready',
    image: '/frames/paint/ezgif-frame-040.jpg',
    description:
      'Vibrant large-format flex banners, rigid sunpack boards, and roll-up standees for outdoor and showroom campaigns.',
    minOrder: 'Bulk & Single',
    customizable: true,
  },
  {
    id: 'brochures-catalogues',
    name: 'Brochures & Catalogues',
    category: 'Printing',
    tag: 'Multi-Page',
    image: '/images/products/brochures.jpg',
    description:
      'Tri-fold brochures, saddle-stitched catalogues, and glossy flyers printed in sharp CMYK color accuracy.',
    minOrder: '100+ pcs',
    customizable: true,
  },
  {
    id: 'school-diaries',
    name: 'School Diaries & Calendars',
    category: 'Institutional',
    tag: 'Institutional',
    image: '/images/products/brochures.jpg',
    description:
      'Custom-bound academic diaries, wall/desk calendars, report files, and student ID cards with school crest.',
    minOrder: '50+ pcs',
    customizable: true,
  },
  {
    id: 'corporate-gift-sets',
    name: 'Executive Corporate Gift Sets',
    category: 'Corporate Gifting',
    tag: 'Luxury Box',
    image: '/frames/golden/ezgif-frame-045.jpg',
    description:
      'Curated gift boxes combining custom diaries, metal pens, insulated bottles, and engraved metal keyrings.',
    minOrder: '10+ sets',
    customizable: true,
  },
  {
    id: 'packaging-stickers',
    name: 'Product Packaging Stickers',
    category: 'Branding',
    tag: 'Custom Die-Cut',
    image: '/images/products/packaging-stickers.jpg',
    description:
      'Waterproof vinyl labels, metallic foil seals, and custom die-cut stickers for jars, boxes, and retail bags.',
    minOrder: '100+ pcs',
    customizable: true,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Wide Range of Printing Solutions',
    desc: 'From pocket-sized visiting cards to monumental outdoor LED signage, every format is produced in-house.',
  },
  {
    title: 'Customized Designs',
    desc: 'Dedicated design assistance to turn your rough ideas or brand guidelines into print-ready artwork.',
  },
  {
    title: 'Quality Printing Materials',
    desc: 'Premium paper stocks, fade-resistant inks, durable acrylics, and tested corporate giftware.',
  },
  {
    title: 'Competitive Bulk Order Pricing',
    desc: 'Transparent, scalable pricing tailored for startups, schools, hospitals, and large enterprises.',
  },
  {
    title: 'Multiple Product Options',
    desc: 'Diverse finishes, sizes, and customization techniques so your brand stands out from the crowd.',
  },
  {
    title: 'Support for Businesses of Every Size',
    desc: 'Whether you need 100 flyers or a full institutional rollout, every order receives the same care.',
  },
  {
    title: 'Convenient Ordering Support',
    desc: 'Fast, responsive communication on WhatsApp and phone from initial brief to final dispatch.',
  },
  {
    title: 'Complete Branding Under One Roof',
    desc: 'Eliminate vendor juggling—printing, gifting, signage, and packaging all handled seamlessly.',
  },
];

export const INDUSTRIES = [
  'Schools & Educational Institutions',
  'Hospitals & Diagnostic Centres',
  'Retail Shops & Showrooms',
  'Restaurants & Cafés',
  'Real Estate Companies',
  'Corporate Offices',
  'Event Management Companies',
  'Manufacturers & Distributors',
  'Startups & Small Businesses',
  'NGOs & Social Organizations',
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Share Your Requirement',
    desc: 'Tell us about your printing, promotional product, or branding needs via WhatsApp, phone, or our studio.',
  },
  {
    step: '02',
    title: 'Design & Approval',
    desc: 'Share your artwork or get design assistance from our team. Approve the final proof before printing.',
  },
  {
    step: '03',
    title: 'Production',
    desc: 'Your order moves into our precision printing, customization, and fabrication workflow.',
  },
  {
    step: '04',
    title: 'Quality Check',
    desc: 'Every batch is inspected for color accuracy, finish, and durability before dispatch.',
  },
  {
    step: '05',
    title: 'Delivery',
    desc: 'Receive your completed order cleanly packaged and right on the agreed delivery schedule.',
  },
];

export const FAQS = [
  {
    q: 'What products does Marketing Karwao offer?',
    a: 'We offer visiting cards, pamphlets, Sunpack boards, flex printing, LED boards, calendars, diaries, keyrings, corporate gifts, printed T-shirts, customized mugs & bottles, and many more printing and branding products.',
  },
  {
    q: 'Do you accept bulk orders?',
    a: 'Yes, we accept bulk orders for various printing and promotional products. Minimum quantities depend on the product, and we offer competitive bulk pricing.',
  },
  {
    q: 'Can I get customized printing with my company logo?',
    a: 'Yes, many of our products can be customized with your logo, brand name, design, and required details.',
  },
  {
    q: 'Do you provide design services?',
    a: 'Design assistance is available for various printing and branding requirements so your artwork is crisp and print-ready.',
  },
  {
    q: 'How can I place an order?',
    a: 'You can contact us through WhatsApp or phone on 9682240020 and share your product requirements.',
  },
  {
    q: 'Where is Marketing Karwao located?',
    a: 'We are located at Bandha Road, Near Azmi Digital, Faizullaganj, Lucknow, Uttar Pradesh – 226020.',
  },
];

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  submenu?: NavSubItem[];
}

export const NEOTEL_INFO = {
  brandName: "Neotel",
  legalName: "Telikom Nauru Corporation t/a Neotel",
  addressLines: [
    "Telikom Nauru Corporation t/a Neotel,",
    "Ground Floor Civic Center,",
    "Aiwo District,",
    "Republic of Nauru",
  ],
  phoneLocal: "123",
  phoneInternational: "(+674) 2222 123",
  phoneRaw: "+674 2222123",
  email: "support@neotel.nr",
  partnershipsEmail: "partnerships@neotel.nr",
  csrEmail: "csr@neotel.nr",
  hours: "8:00 AM - 12:00 AM",
  storeShort: "Civic Centre Complex",
  storeMapLink: "https://maps.app.goo.gl/3UNzEXszFVtNQHBZA",
  selfcareUrl: "https://selfcare.neotel.nr",
  apkDownloadUrl: "https://www.neotel.nr/Neotel%201.2.69%202.apk",
  logoSrc: "/static/media/menuIcon.23f18b4a719a8974e9ec.png",
  copyrightYear: 2026,
  copyrightText: "Telikom Nauru Corporation",
};

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://tinyurl.com/FBNeotel",
  },
  {
    name: "X",
    href: "https://x.com/NeotelNauru",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/neotelnauru",
  },
  {
    name: "LinkedIn",
    href: "https://tinyurl.com/Linkedneotel",
  },
  {
    name: "YouTube",
    href: "https://tinyurl.com/YTneotel",
  },
] as const;

export const TOP_UTILITY_ITEMS = [
  {
    label: "Visit our Store",
    value: "Civic Centre Complex",
    href: "https://maps.app.goo.gl/3UNzEXszFVtNQHBZA",
    type: "location" as const,
  },
  {
    label: "Write to Us",
    value: "support@neotel.nr",
    href: "mailto:support@neotel.nr",
    type: "email" as const,
  },
  {
    label: "Talk to Us",
    value: "8:00 AM - 12:00 AM",
    href: undefined,
    type: "hours" as const,
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Payment", href: "/buy" },
  {
    label: "About",
    href: "/about-company/aboutus",
    submenu: [
      { label: "About us", href: "/about-company/aboutus" },
      { label: "Partners", href: "/about-company/partners" },
      { label: "Who We Are", href: "/about-company/who-we-are" },
    ],
  },
  {
    label: "News",
    href: "/about-company/press-release",
    submenu: [{ label: "Press Release", href: "/about-company/press-release" }],
  },
  {
    label: "Contact",
    href: "/help-at-hand/contact-us",
    submenu: [{ label: "Contact Us", href: "/help-at-hand/contact-us" }],
  },
];

export interface FooterLink {
  name: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
}

export const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Quick Access",
    links: [
      { name: "Prepaid", disabled: true },
      { name: "Postpaid", href: "/quick-access/postpaid" },
      { name: "Roaming", disabled: true },
      { name: "International Tarrif", href: "/quick-access/international-tarrif" },
      { name: "Data Bundles", disabled: true },
      { name: "Special Offers", disabled: true },
      { name: "Neotel Business", href: "/quick-access/neotel-business" },
      { name: "My Neotel", disabled: true },
    ],
  },
  {
    title: "About Company",
    links: [
      { name: "Brand", href: "/about-company/brand" },
      { name: "Careers", href: "/about-company/careers" },
      { name: "Partners", href: "/about-company/partners" },
      { name: "Who We Are", href: "/about-company/who-we-are" },
      { name: "Management Team", href: "/about-company/management-team" },
      { name: "Press Release", href: "/about-company/press-release" },
      {
        name: "Corporate Responsibility",
        href: "/about-company/corporate-responsibility",
      },
      {
        name: "Terms and Conditions",
        href: "/about-company/terms-and-conditions",
      },
      { name: "Privacy Policy", href: "/about-company/privacy-policy" },
    ],
  },
  {
    title: "Help at Hand",
    links: [
      { name: "Contact Us", href: "/help-at-hand/contact-us" },
      {
        name: "Manage Your Account",
        href: "https://selfcare.neotel.nr/",
        external: true,
      },
      { name: "Store Locator", disabled: true },
      { name: "General FAQ's", href: "/help-at-hand/general-faq's" },
      { name: "Prepaid FAQ's", href: "/help-at-hand/prepaid-faq's" },
      { name: "Post-paid FAQ's", href: "/help-at-hand/post-paid-faq's" },
      {
        name: "Data Bundles FAQ's",
        href: "/help-at-hand/data-bundles-faq's",
      },
      { name: "Roaming FAQ's", href: "/help-at-hand/roaming-faq's" },
    ],
  },
];

export const HERO_SLIDES = [
  {
    id: "connect",
    image: "/static/media/HomePage_Neotel.35c8480989bac92f232e.jpg",
    title: "Welcome to Neotel",
    subtitle: "Connect with Confidence",
    description: "",
    ctaLabel: "Get Started",
    theme: "light" as const,
  },
  {
    id: "innovate",
    image: "/static/media/HomePage_Neotel3.cad4d171bdb9d390251f.png",
    title: "Innovating for Tomorrow",
    subtitle: "",
    description:
      "At Neotel, we are constantly pushing the boundaries of technology.",
    ctaLabel: "View Our Plans",
    theme: "dark" as const,
  },
];

export const HOME_COMMITMENT_BANNER = {
  image: "/static/media/HomePage_neotel2.8b7904092e4ffc3be631.png",
  headingLine1: "Welcome to Neotel:",
  headingLine2: "Connect with Confidence",
  body: "Neotel is poised to revolutionize the telecommunications landscape with the launch of Nauru’s first 5G Plus technology. As a leader in next-gen connectivity, we’re dedicated to providing a fast, reliable, and seamless communication experience for Nauru and beyond.",
};

export const HOME_FEATURE_CARDS = [
  {
    title: "Cutting-Edge Technology",
    content:
      "Neotel’s 5G Plus network is built on the latest advancements in telecommunications, offering unmatched speed, reliability, and coverage. We’ve partnered with industry giants like Nokia, Samsung, WPITS, Apple, Blue Arcus, Motorola, and Starlink to ensure that our technology is not only state-of-the-art but also globally recognized for its excellence.",
    image: "/static/media/CuttingEdge.1a785ae88b1bd87f80bb.png",
  },
  {
    title: "A Commitment to Innovation",
    content:
      "Innovation is at the heart of everything we do. Neotel is dedicated to continuously pushing the boundaries of what’s possible in telecommunications, ensuring that our customers always have access to the best technology available.",
    image: "/static/media/CommitmentInnovation.3519a3ac4ad4e08c2666.png",
  },
  {
    title: "Global Reach, Local Roots",
    content:
      "While Neotel is a global player in the telecommunications industry, we are proudly based in Nauru. Our mission is to bring world-class connectivity to our home base and extend it to the entire Pacific, making sure that no one is left behind in the digital revolution.",
    image: "/static/media/GlobalSearch.29c0a077ecdb47f9061d.png",
  },
];

export const HOME_REVOLUTION = {
  title: "Join the Revolution: Neotel 5G Plus",
  intro:
    "Neotel’s 5G Plus isn’t just a network; it’s a revolution. From real-time gaming with zero lag to crystal-clear video calls with loved ones halfway around the world, Neotel’s 5G Plus is designed to meet the demands of the modern digital lifestyle.",
  points: [
    {
      label: "For Everyone:",
      text: "Neotel’s 5G Plus is designed for everyone. Whether you’re a student, a professional, or just someone who loves to stay connected, our network offers something for you. With Neotel, you can explore, create, and connect with confidence.",
    },
    {
      label: "For Businesses:",
      text: "In today’s fast-paced world, connectivity is key to success. Neotel’s 5G Plus network offers businesses the tools they need to thrive in the digital economy, from cloud-based solutions to seamless video conferencing and beyond.",
    },
    {
      label: "For Gamers:",
      text: "Experience gaming like never before with lightning-fast speeds and ultra-low latency. Neotel’s 5G Plus lets you compete in real-time, whether you’re battling it out in your favorite game or streaming your gameplay to a global audience.",
    },
  ],
  image: "/static/media/NeotelHomePageCard.672b5408d2f7fbea009a.png",
};

export const HOME_GET_READY = {
  image: "/static/media/HomePage_Neotel4.994212fd1366b835afcc.png",
  headingLine1: "Get Ready to",
  headingLine2: "Connect with Confidence",
  intro:
    "Neotel’s 5G Plus network is coming soon to Nauru, and we’re excited to bring you a new era of connectivity. Stay tuned for more updates, and get ready to experience the future with Neotel.",
  points: [
    {
      label: "Follow Us:",
      text: "Stay updated with the latest from Neotel by following us on social media.",
    },
    {
      label: "Join Us:",
      text: "Be part of the Neotel revolution. Explore career opportunities with us today.",
    },
    {
      label: "Learn More:",
      text: "Discover how Neotel’s 5G Plus technology can transform your digital experience.",
    },
  ],
  ctaLabel: "Explore More",
};

export const NETBAND_TESTIMONIALS = [
  {
    name: "Nauru Local",
    role: "Customer",
    company: "Neotel",
    content:
      "Neotel's 5G Plus technology is a game-changer for our community. The speed is incredible and the reliability is unmatched. I can now stream HD content and work from home without any issues. Our entire island is better connected now.",
    avatar: "/static/media/Deepak.cee891a14935fd4b45f0.jpeg",
    rating: 5,
  },
  {
    name: "Pacific Network Expert",
    role: "Network Engineer",
    company: "Telikom",
    content:
      "Working with Neotel on our 5G Plus rollout has been incredibly rewarding. The infrastructure is state-of-the-art and the performance exceeds all expectations. This is truly bringing Nauru into the future.",
    avatar: "/static/media/DeepakImage.77a46d93c6d5184089ca.JPG",
    rating: 5,
  },
  {
    name: "Small Business Owner",
    role: "Entrepreneur",
    company: "Local Commerce",
    content:
      "As a small business owner, the connectivity Neotel provides is transforming how we operate. We can now process transactions online, serve customers better, and expand our reach beyond our island. The impact is huge.",
    avatar: "/static/media/Deviceimg.edc20e37fe1463a04242.png",
    rating: 5,
  },
];

export const PARTNERS_LIST = [
  {
    image: "/static/media/SamsungCard.d4693dc98d48141d6660.jpg",
    title: "Samsung",
    description:
      "Our partnership with Samsung enables us to offer high-end handsets, tablets and accessories to our customers.",
    link: "https://www.samsung.com/au/",
  },
  {
    image: "/static/media/NokiaCard.d75794585ae4feb81f25.jpg",
    title: "Nokia",
    description:
      "Together, we provide cutting-edge 5G+ mobile solutions that allow our customers to access high-speed internet anytime, anywhere.",
    link: "https://www.nokia.com/",
  },
  {
    image: "/static/media/AppleCard.9e3351cfe03d5c21904f.jpg",
    title: "Apple",
    description:
      "Our partnership with Apple enables us to offer high-end handsets, tablets and accessories to our customers.",
    link: "https://www.apple.com/au/",
  },
  {
    image: "/static/media/WPITCard.04432ec25dc7576c762f.jpg",
    title: "World Phone IT Services",
    description:
      "We integrate WPIT’s advanced cloud technology with our network to deliver seamless and scalable services to businesses in Nauru and Pacific.",
    link: "https://wpits.com",
  },
  {
    image: "/static/media/BlueArcusCard.5b4b6b92fca01b91a044.jpg",
    title: "Bluearcus",
    description:
      "Together with Blue Arcus, we offer advanced telecommunications solutions that enable seamless communication for businesses worldwide.",
    link: "https://www.bluearcus.com",
  },
  {
    image: "/static/media/MotoRolaCard.05bad54280cdc4bfa3e9.jpg",
    title: "Motorola",
    description:
      "Through our partnership with Motorola, we provide our customers with premium handsets, tablets, and accessories.",
    link: "https://www.motorola.com.au/",
  },
];

export const PRESS_RELEASES = [
  {
    image: "/static/media/neotelNewsCard.6ffe84e254c667424232.jpg",
    date: "December 4, 2024",
    heading: "The launch of Oceania's First nationwide 5G+ Service",
    description:
      "Discover the latest innovations from Samsung and how they are revolutionizing the tech world.",
    fbLink: "https://www.facebook.com/share/p/15sPYARbrw/",
  },
  {
    image: "/static/media/preeSeleaseCard2.a9d09d58fa1add4f4cb1.jpg",
    date: "December 4, 2024",
    heading: "Leadership That listen : Join the movement for Change",
    description:
      "Apple continues to push boundaries with its new announcements that redefine technology.",
    fbLink:
      "https://www.facebook.com/photo/?fbid=891763889786116&set=pcb.891765529785952",
  },
  {
    image: "/static/media/prereleaseCard3.78daad6f40cf43d5f21b.jpg",
    date: "December 4, 2024",
    heading: "Revitalize Our nation : Join the movement for Change",
    description:
      "Stay updated with key initiatives shaping the future of technology.",
    fbLink:
      "https://www.facebook.com/100068575385848/posts/891765529785952/?mibextid=wwXIfr&rdid=xWqH0R4IHvedlR1f#",
  },
];

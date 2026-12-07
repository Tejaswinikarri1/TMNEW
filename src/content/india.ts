import type { ServicePage } from "./types";

/**
 * TM Digital India copy. Taken from the owner's India source text (home, about, marketplace
 * management, menu and catalogue, customer experience, advertising, growth, analytics,
 * portfolio and contact). India copy uses the spelling "optimisation".
 * Business email and website were left as placeholders in the source and are not published.
 */

export const indiaBoundaries = [
  "Restaurants retain responsibility for food preparation, order fulfilment, refunds, compensation and other decisions requiring restaurant-side authority.",
  "All access and operations are subject to the restaurant's authorisation and the applicable platform rules.",
  "Customer feedback and service recovery calls follow platform rules and customer permissions.",
  "Advertising expenditure is separate from TM Digital India's management fees unless expressly included in a written agreement.",
  "We do not guarantee specific sales or ranking results.",
  "Reports cover only the data that is available and authorised.",
];

export const indiaHome = {
  metaTitle: "TM Digital India | Swiggy and Zomato management",
  metaDescription:
    "Restaurant marketplace management in India: Swiggy and Zomato accounts, menu optimisation, customer experience, advertising and reporting.",
  hero: {
    eyebrow: "A division of TM Digital",
    title: "Restaurant Marketplace Management. Digital Strategy. Business Growth.",
    text: "Helping restaurants manage, optimise and strengthen their presence across digital food delivery marketplaces.",
  },
  intro: [
    "The restaurant industry is increasingly influenced by online ordering platforms, digital customer experiences and marketplace visibility. Managing these channels effectively requires more than simply listing a restaurant online.",
    "TM Digital India works with restaurants to improve their marketplace operations, strengthen customer experiences and make better use of digital growth opportunities.",
    "We support restaurants with operational management, menu optimisation, customer experience management, marketplace advertising and performance analysis.",
  ],
  objective:
    "To help restaurants operate more effectively on digital marketplaces and make informed decisions that support sustainable business growth.",
  whatWeDo: [
    { title: "Swiggy Marketplace Management", slug: "marketplace-management" },
    { title: "Zomato Marketplace Management", slug: "marketplace-management" },
    { title: "Restaurant Menu Optimisation", slug: "menu-optimisation" },
    { title: "Customer Feedback & Complaint Management", slug: "customer-experience" },
    { title: "Marketplace Advertising & Promotions", slug: "marketplace-advertising" },
    { title: "Restaurant Performance Monitoring", slug: "analytics-reporting" },
    { title: "Growth Strategy & Reporting", slug: "restaurant-growth" },
  ],
  audience: {
    heading: "Who we work with",
    lead: "We support:",
    groups: [
      "Independent restaurants",
      "Multi-outlet restaurant businesses",
      "Cloud kitchens",
      "Cafés and QSR businesses",
      "Emerging restaurant brands",
      "Established restaurant chains",
    ],
  },
  approach: {
    heading: "Our approach",
    steps: [
      { title: "Understand", text: "We assess your restaurant's existing marketplace presence, operations and business objectives." },
      { title: "Optimise", text: "We identify opportunities to improve menus, availability, customer experience and marketplace management." },
      { title: "Manage", text: "We provide structured remote management and operational support according to an agreed service scope." },
      { title: "Measure", text: "We monitor performance, prepare reports and recommend improvements based on available data." },
    ],
  },
  cta: {
    heading: "Ready to improve your restaurant's digital operations?",
    text: "Let us review your restaurant's current marketplace presence and identify opportunities for improvement.",
  },
};

export const indiaAbout = {
  metaTitle: "About TM Digital India | Restaurant marketplace management",
  metaDescription:
    "TM Digital India is the India market division of TM Digital, helping restaurants manage Swiggy and Zomato operations from Hyderabad, Telangana.",
  intro: [
    "TM Digital India is the India market division of TM Digital, a business growth and digital strategy company.",
    "Our focus in India is helping restaurants navigate and manage their digital marketplace operations, particularly across food delivery platforms such as Swiggy and Zomato.",
  ],
  story: [
    "We recognise that restaurant owners and managers have several responsibilities to manage every day, from food preparation and staff coordination to customer satisfaction and business performance.",
    "Digital marketplace management adds another layer of operational responsibility.",
    "TM Digital India aims to support restaurants by providing structured marketplace management, customer experience support and performance-focused digital services.",
  ],
  purpose: "To improve how restaurants understand, manage and use digital marketplaces as part of their business operations and growth strategies.",
  mission:
    "To provide restaurants with practical digital management solutions, operational support and performance insights that help them compete more effectively in an increasingly digital food industry.",
  vision:
    "To become a trusted restaurant growth and digital marketplace management partner, supporting restaurant businesses across India and eventually other markets.",
  values: [
    { title: "Accountability", text: "We take responsibility for the activities agreed with our clients." },
    { title: "Transparency", text: "We communicate clearly and provide understandable performance reports." },
    { title: "Efficiency", text: "We aim to improve operational processes and reduce avoidable management difficulties." },
    { title: "Customer Focus", text: "We recognise the importance of customer satisfaction and restaurant reputation." },
    { title: "Continuous Improvement", text: "We use performance information and operational experience to identify opportunities for improvement." },
  ],
  philosophy:
    "Marketplace management should not simply be about keeping a restaurant online. It should be about understanding the entire customer journey, identifying operational weaknesses and improving the restaurant's ability to serve customers effectively.",
};

export const indiaServices: ServicePage[] = [
  {
    slug: "marketplace-management",
    nav: "Marketplace management",
    title: "Restaurant marketplace management",
    metaTitle: "Swiggy and Zomato account management | TM Digital India",
    metaDescription:
      "Professional management of Swiggy and Zomato operations for restaurants: outlet monitoring, menu updates, availability, complaints and multi-outlet reporting.",
    intro: [
      "Professional management of your Swiggy and Zomato operations.",
      "Your restaurant's digital storefront is an important part of its business. Customers use marketplace listings to discover restaurants, explore menus, compare prices, place orders and share feedback.",
      "TM Digital India provides structured marketplace management services to help restaurants monitor and manage their presence across Swiggy and Zomato.",
    ],
    sections: [
      {
        kind: "groups",
        heading: "Our services",
        groups: [
          {
            title: "Swiggy account management",
            items: [
              "Outlet status monitoring",
              "Menu and catalogue updates",
              "Item availability monitoring",
              "Stock and item status coordination",
              "Complaint monitoring and escalation",
              "Order-related operational coordination",
              "Customer feedback support",
              "Performance monitoring",
            ],
          },
          {
            title: "Zomato account management",
            items: [
              "Outlet status monitoring",
              "Menu and catalogue updates",
              "Item availability management",
              "Complaint monitoring and follow-up",
              "Order-related issue coordination",
              "Customer experience support",
              "Performance monitoring and reporting",
            ],
          },
          {
            title: "Multi-outlet management",
            items: [
              "Outlet-specific monitoring",
              "Standardised operational procedures",
              "Outlet performance tracking",
              "Menu consistency checks",
              "Centralised reporting",
              "Communication and escalation procedures",
            ],
          },
        ],
      },
      {
        kind: "note",
        heading: "For multi-outlet businesses",
        text: ["For restaurant businesses operating multiple locations, we can provide structured monitoring and reporting across participating outlets."],
      },
      {
        kind: "steps",
        heading: "Our management process",
        steps: [
          { title: "Account assessment", text: "We review the restaurant's existing marketplace accounts and understand its operational requirements." },
          { title: "Onboarding", text: "We establish access permissions, operating hours, communication channels and approval procedures." },
          { title: "Daily management", text: "We perform the agreed monitoring and management activities." },
          { title: "Issue handling", text: "We identify operational problems and coordinate with the restaurant's authorised contact." },
          { title: "Performance reporting", text: "We provide reports highlighting activity, issues, performance observations and recommended improvements." },
        ],
      },
    ],
    related: ["menu-optimisation", "customer-experience", "analytics-reporting"],
  },
  {
    slug: "menu-optimisation",
    nav: "Menu optimisation",
    title: "Menu and catalogue optimisation",
    metaTitle: "Menu and catalogue optimisation for restaurants | TM Digital India",
    metaDescription:
      "Review and improve digital menus on food delivery marketplaces: structure, descriptions, accuracy, presentation and item availability.",
    intro: [
      "Make your digital menu work better.",
      "Your online menu is more than a list of food items. It influences what customers discover, understand and ultimately decide to order.",
      "A poorly organised menu, unclear descriptions or inconsistent item availability can create unnecessary friction in the ordering process. TM Digital India helps restaurants review and improve their digital menus across supported food delivery marketplaces.",
    ],
    sections: [
      {
        kind: "cards",
        heading: "Our menu services",
        cards: [
          { title: "Menu structure & organisation", text: "We review menu categories and item arrangements to make the catalogue easier for customers to navigate." },
          { title: "Product descriptions", text: "We help improve item descriptions so customers can better understand the food they are ordering." },
          { title: "Menu accuracy", text: "We coordinate updates to item names, descriptions, prices and other approved catalogue information." },
          { title: "Image & presentation review", text: "We identify opportunities to improve food photography and visual presentation." },
          { title: "Item availability", text: "We help monitor unavailable products and coordinate approved availability updates." },
          { title: "Menu performance review", text: "Where platform data is available, we review item-level performance to identify products that may deserve further attention." },
        ],
      },
      {
        kind: "note",
        heading: "Our objective",
        text: ["To help restaurants maintain accurate, organised and customer-friendly digital menus."],
      },
    ],
    related: ["marketplace-management", "marketplace-advertising", "customer-experience"],
  },
  {
    slug: "customer-experience",
    nav: "Customer experience",
    title: "Customer experience management",
    metaTitle: "Customer experience and complaint management | TM Digital India",
    metaDescription:
      "Complaint monitoring, customer feedback calls, issue coordination and service improvement recommendations for restaurants on delivery marketplaces.",
    intro: [
      "Better customer experiences. Stronger restaurant reputation.",
      "Customer experience does not end when an order is placed. Delivery delays, missing items, incorrect orders, product quality concerns and communication problems can influence customer satisfaction and restaurant reputation.",
      "TM Digital India supports restaurants in monitoring customer feedback and coordinating responses to marketplace-related concerns.",
    ],
    sections: [
      {
        kind: "cards",
        heading: "Our services",
        cards: [
          { title: "Complaint monitoring", text: "We monitor authorised marketplace complaint channels and identify issues requiring attention." },
          { title: "Customer feedback calls", text: "We support authorised customer feedback and service recovery calls in accordance with applicable platform rules and customer permissions." },
          { title: "Issue coordination", text: "We communicate relevant complaints to the restaurant's designated team and help track their progress." },
          { title: "Customer experience reporting", text: "We organise complaint and feedback information to identify recurring problems." },
          { title: "Service improvement recommendations", text: "We help restaurants identify patterns that may require changes in preparation, packaging, order accuracy or customer communication." },
        ],
      },
      {
        kind: "note",
        heading: "Our goal",
        text: ["To help restaurants understand customer concerns, improve service processes and build more consistent customer experiences."],
      },
    ],
    related: ["marketplace-management", "analytics-reporting", "restaurant-growth"],
  },
  {
    slug: "marketplace-advertising",
    nav: "Marketplace advertising",
    title: "Marketplace advertising and promotions",
    metaTitle: "Marketplace advertising and promotions | TM Digital India",
    metaDescription:
      "Plan, manage and monitor authorised advertising and promotions on food delivery marketplaces, with budget monitoring and campaign reporting.",
    intro: [
      "Improve your restaurant's digital visibility.",
      "Visibility is an important part of competing in food delivery marketplaces. TM Digital India helps restaurants plan, manage and monitor authorised marketplace advertising and promotional activities.",
    ],
    sections: [
      {
        kind: "list",
        heading: "Our services",
        items: [
          "Marketplace advertising coordination",
          "Campaign planning and monitoring",
          "Promotion and offer management",
          "Advertising performance reviews",
          "Budget monitoring",
          "Campaign reporting",
          "Recommendations for future campaigns",
        ],
      },
      {
        kind: "steps",
        heading: "Our advertising approach",
        steps: [
          { title: "Understand the objective", text: "We identify whether the restaurant wants greater visibility, more orders, increased product discovery or support for a particular campaign." },
          { title: "Plan the campaign", text: "We develop an advertising or promotional approach based on the restaurant's objectives and approved budget." },
          { title: "Monitor performance", text: "We review available campaign data, including spending, impressions, clicks and attributed orders where reported." },
          { title: "Evaluate results", text: "We analyse the available information and recommend improvements." },
        ],
      },
      {
        kind: "note",
        heading: "Important",
        text: [
          "Advertising expenditure is separate from TM Digital India's management fees unless expressly included in a written agreement.",
          "Advertising outcomes are influenced by factors such as pricing, competition, menu quality, customer demand, platform algorithms and restaurant operations. We do not guarantee specific sales or ranking results.",
        ],
      },
    ],
    related: ["menu-optimisation", "analytics-reporting", "restaurant-growth"],
  },
  {
    slug: "restaurant-growth",
    nav: "Restaurant growth",
    title: "Restaurant growth and strategy",
    metaTitle: "Restaurant growth and digital audits | TM Digital India",
    metaDescription:
      "Restaurant digital audits, competitor reviews, product launch support, menu performance insights, feedback analysis and growth recommendations.",
    intro: [
      "Beyond marketplace management.",
      "Managing a restaurant's Swiggy and Zomato accounts is only one part of its digital business. Sustainable growth requires understanding customers, products, pricing, competition and operational performance.",
      "TM Digital India aims to help restaurants identify opportunities beyond routine account management.",
    ],
    sections: [
      {
        kind: "cards",
        heading: "Our growth services",
        cards: [
          { title: "Restaurant digital audits", text: "We review the restaurant's marketplace presence and identify potential improvement areas." },
          { title: "Competitor & market reviews", text: "We examine relevant publicly available marketplace information to understand competitive positioning." },
          { title: "Product launch support", text: "We help coordinate digital catalogue updates and approved promotional activities for new menu items." },
          { title: "Menu performance insights", text: "We review available product-level information to identify trends and opportunities." },
          { title: "Customer feedback analysis", text: "We organise feedback to help identify common customer concerns and preferences." },
          { title: "Growth recommendations", text: "We prepare practical recommendations based on available performance data and business objectives." },
        ],
      },
      {
        kind: "note",
        heading: "Our approach",
        text: [
          "We believe restaurant growth should be informed by evidence, not assumptions.",
          "Our recommendations are intended to help restaurant owners make more informed decisions about their digital operations.",
        ],
      },
    ],
    related: ["analytics-reporting", "menu-optimisation", "marketplace-advertising"],
  },
  {
    slug: "analytics-reporting",
    nav: "Analytics and reporting",
    title: "Analytics and performance reporting",
    metaTitle: "Restaurant analytics and performance reports | TM Digital India",
    metaDescription:
      "Daily operational updates, weekly reviews and monthly performance reports covering orders, sales, complaints, ratings, availability and advertising.",
    intro: [
      "Understand your restaurant's digital performance.",
      "Information is valuable when it helps a business make better decisions. TM Digital India provides structured reporting to help restaurants understand their marketplace activities and identify areas that may require attention.",
    ],
    sections: [
      {
        kind: "list",
        heading: "What we monitor",
        intro: "Where the relevant data is available and authorised, our reports may cover:",
        items: [
          "Total orders",
          "Sales and revenue figures",
          "Order cancellations",
          "Customer complaints",
          "Customer ratings",
          "Item availability",
          "Best-performing products",
          "Advertising expenditure",
          "Campaign performance",
          "Outlet-level performance",
        ],
      },
      {
        kind: "cards",
        heading: "Reporting services",
        cards: [
          { title: "Daily operational updates", text: "A summary of relevant operational activities, issues and pending actions." },
          { title: "Weekly performance reviews", text: "A review of important marketplace observations and recurring problems." },
          { title: "Monthly performance reports", text: "A structured report presenting available performance figures, comparisons and recommendations." },
        ],
      },
      {
        kind: "steps",
        heading: "Our reporting philosophy",
        intro: "We do not believe reports should simply contain numbers. A useful report should explain:",
        steps: [
          { title: "What happened?", text: "The activity and figures for the period." },
          { title: "What changed?", text: "How the period compares with earlier ones." },
          { title: "What may have caused the change?", text: "The factors that may explain it." },
          { title: "What needs attention?", text: "The issues that should be looked at first." },
          { title: "What should the restaurant consider doing next?", text: "Practical recommendations." },
        ],
      },
    ],
    related: ["restaurant-growth", "marketplace-advertising", "customer-experience"],
  },
];

export const indiaPortfolioIntro = {
  title: "Practical experience. Operational understanding. Measurable work.",
  intro: [
    "At TM Digital India, we value practical experience and structured problem-solving.",
    "Our portfolio section presents relevant operational experience, selected work, analytical projects and examples of how we approach restaurant marketplace management.",
    "We aim to demonstrate not only what we offer, but also the knowledge and working methods behind our services.",
  ],
  experience: [
    {
      title: "Restaurant marketplace operations",
      lead: "Practical experience working with restaurant delivery marketplace operations, including:",
      items: [
        "Swiggy and Zomato account monitoring",
        "Multi-outlet marketplace operations",
        "Menu and item availability management",
        "Customer complaint monitoring",
        "Order-related issue coordination",
        "Customer feedback calls",
        "Restaurant team coordination",
        "Food product photography and video coordination",
        "Marketplace performance monitoring",
      ],
    },
    {
      title: "Operational reporting & analysis",
      lead: "Experience preparing structured restaurant performance reports, including:",
      items: [
        "Daily and periodic performance tracking",
        "Order and sales analysis",
        "Complaint monitoring",
        "Performance comparisons",
        "Graphical reporting",
        "Identification of operational improvement areas",
      ],
    },
    {
      title: "Digital marketing & business development",
      lead: "Work and projects involving:",
      items: [
        "Digital marketing strategy",
        "Business growth planning",
        "Digital presence development",
        "Website creation",
        "Marketing documentation",
        "Client proposal development",
        "Business performance frameworks",
      ],
    },
  ],
  projects: [
    { title: "Restaurant marketplace performance reporting", text: "Structured reporting and graphical presentation of restaurant marketplace performance data." },
    { title: "Multi-outlet marketplace monitoring", text: "Operational monitoring processes for restaurant outlets, including availability checks, complaints and order-related coordination." },
    { title: "Customer feedback & complaint tracking", text: "Structured approaches to monitoring customer concerns and organising feedback for operational review." },
    { title: "Digital business growth framework", text: "Development of business audit, marketing strategy and performance assessment materials." },
  ],
  commitment: [
    "We believe credibility should be built through practical work, transparency and continuous improvement.",
    "As our client portfolio grows, this section will feature authorised client case studies, project outcomes and documented examples of our work.",
  ],
};

export const indiaContact = {
  title: "Let's discuss your restaurant's digital growth",
  intro: [
    "Whether you operate an independent restaurant, cloud kitchen, café or multi-outlet restaurant business, TM Digital India would be interested in understanding your requirements.",
    "We can begin with a review of your current digital marketplace presence and identify potential areas for improvement.",
  ],
  auditHeading: "Request a restaurant marketplace audit",
  wouldLike: [
    "Restaurant or business name",
    "Contact person's name",
    "Phone number",
    "Email address",
    "Restaurant location",
    "Number of outlets",
    "Swiggy listing link",
    "Zomato listing link",
    "Main operational challenges",
    "Services you are interested in",
  ],
  closing: "We look forward to understanding your restaurant's needs and exploring how we can support your digital operations.",
};

export const indiaPortfolioCategories = [
  "Marketplace Operations",
  "Performance Reporting",
  "Menu Optimisation",
  "Customer Experience",
  "Creative & Content",
  "Digital Growth",
];

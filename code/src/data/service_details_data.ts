interface ServiceDetail {
  id: number;
  title: string;
  breadcrumbTitle: string;
  mainHeading: string;
  subHeading: string;
  description: string[];
  section1: {
    title: string;
    items: string[];
  };
  section2: {
    title: string;
    items: string[];
  };
  approach: {
    description: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
}

const serviceDetailsData: ServiceDetail[] = [
  {
    id: 1,
    title: "Video Editing",
    breadcrumbTitle: "Video Editing",
    mainHeading: "Video Editing for",
    subHeading: "brand storytelling",
    description: [
      "Video Editing is the art of crafting high-quality and engaging videos that tell stories, promote brands, and capture attention across all digital platforms.",
      "From promotional ads to social media content, we bring your vision to life with creativity and precision. Here's what our video editing services include:"
    ],
    section1: {
      title: "1/ Promotional Videos:",
      items: [
        "We create compelling promotional videos that showcase your products, services, or brand story in an engaging and professional manner.",
        "Our promotional videos are designed to capture attention, convey your message effectively, and drive action from your target audience.",
        "Key aspects include storytelling, visual effects, color grading, sound design, and strategic pacing to maximize impact."
      ]
    },
    section2: {
      title: "2/ Social Media Content:",
      items: [
        "We specialize in creating short-form content optimized for social media platforms like Instagram, TikTok, YouTube Shorts, and Facebook.",
        "Our social media videos are crafted to increase engagement, build brand awareness, and grow your online presence across all platforms.",
        "Key elements include trending formats, platform-specific optimization, captions, transitions, and audience-focused content strategy."
      ]
    },
    approach: {
      description: "Our video editing approach involves a comprehensive process to ensure that every video tells your story effectively and achieves your goals. Here's our typical approach to video editing:",
      steps: [
        {
          title: "Concept and Planning:",
          description: "We start by understanding your brand, message, and target audience to develop a creative concept that aligns with your goals and resonates with viewers."
        },
        {
          title: "Editing and Production:",
          description: "Our skilled editors craft your video using professional techniques including cutting, transitions, color grading, sound design, and visual effects to create compelling content."
        },
        {
          title: "Delivery and Optimization:",
          description: "We deliver your final video in the required formats and resolutions, optimized for your intended platforms, and provide revisions based on your feedback."
        }
      ]
    }
  },
  {
    id: 2,
    title: "Digital & Social Media Marketing",
    breadcrumbTitle: "Digital Marketing",
    mainHeading: "Digital Marketing for",
    subHeading: "online growth",
    description: [
      "Digital & Social Media Marketing focuses on building your online presence through strategic campaigns, content creation, and audience engagement across all platforms.",
      "We help you grow your brand, increase followers, and drive real results through data-driven strategies. Here's what our digital marketing services include:"
    ],
    section1: {
      title: "1/ Social Media Strategy:",
      items: [
        "We develop comprehensive social media strategies tailored to your brand, audience, and business goals across all major platforms.",
        "Our strategies focus on increasing engagement, building community, and driving conversions through targeted content and campaigns.",
        "Key aspects include content planning, audience analysis, competitor research, and performance optimization for maximum ROI."
      ]
    },
    section2: {
      title: "2/ Content Creation & Management:",
      items: [
        "We create engaging content that resonates with your audience and drives meaningful interactions across all your social channels.",
        "Our content management includes regular posting, community engagement, and real-time response to maintain active brand presence.",
        "Key elements include visual content creation, copywriting, hashtag strategy, and consistent brand voice across platforms."
      ]
    },
    approach: {
      description: "Our digital marketing approach combines data-driven insights with creative execution to deliver measurable results. Here's our comprehensive approach to digital marketing:",
      steps: [
        {
          title: "Strategy Development:",
          description: "We analyze your market, competitors, and audience to develop a comprehensive digital marketing strategy that aligns with your business objectives."
        },
        {
          title: "Campaign Execution:",
          description: "We implement targeted campaigns across multiple channels, creating engaging content and managing your online presence to maximize reach and engagement."
        },
        {
          title: "Analytics and Optimization:",
          description: "We continuously monitor performance metrics and optimize campaigns based on data insights to ensure maximum ROI and sustained growth."
        }
      ]
    }
  },
  {
    id: 3,
    title: "Graphics Designing",
    breadcrumbTitle: "Graphics Design",
    mainHeading: "Graphics Design for",
    subHeading: "visual identity",
    description: [
      "Graphics Designing involves creating stunning visuals and brand materials that communicate your identity and captivate your audience across all touchpoints.",
      "From logos to marketing materials, we design graphics that make your brand memorable and impactful. Here's what our graphics design services include:"
    ],
    section1: {
      title: "1/ Brand Identity Design:",
      items: [
        "We create comprehensive brand identities including logos, color palettes, typography, and visual guidelines that represent your brand's essence.",
        "Our brand designs are crafted to be memorable, scalable, and consistent across all applications and platforms.",
        "Key aspects include logo design, brand guidelines, business cards, letterheads, and complete visual identity systems."
      ]
    },
    section2: {
      title: "2/ Marketing Materials:",
      items: [
        "We design compelling marketing materials including brochures, flyers, social media graphics, and digital assets that drive engagement.",
        "Our marketing designs are optimized for both print and digital use, ensuring consistent brand representation across all channels.",
        "Key elements include layout design, visual hierarchy, color psychology, and strategic messaging integration."
      ]
    },
    approach: {
      description: "Our graphics design approach focuses on creating visually compelling designs that effectively communicate your brand message. Here's our systematic approach to graphics design:",
      steps: [
        {
          title: "Creative Brief and Research:",
          description: "We start by understanding your brand, target audience, and design objectives to create a comprehensive creative brief that guides the design process."
        },
        {
          title: "Design Development:",
          description: "Our designers create multiple design concepts, refining and iterating based on feedback to develop the perfect visual solution for your needs."
        },
        {
          title: "Finalization and Delivery:",
          description: "We deliver final designs in all required formats and provide brand guidelines to ensure consistent application across all your marketing materials."
        }
      ]
    }
  },
  {
    id: 4,
    title: "Personal Branding",
    breadcrumbTitle: "Personal Branding",
    mainHeading: "Personal Branding for",
    subHeading: "professional growth",
    description: [
      "Personal Branding focuses on developing a strong and consistent personal image across platforms to help you stand out and build trust with your audience.",
      "From visual identity to content strategy, we help you grow your influence and establish yourself as an authority in your field. Here's what our personal branding services include:"
    ],
    section1: {
      title: "1/ Brand Strategy & Positioning:",
      items: [
        "We develop a comprehensive personal brand strategy that defines your unique value proposition, target audience, and positioning in your industry.",
        "Our brand positioning helps you differentiate yourself from competitors and establish a clear, memorable identity in your field.",
        "Key aspects include brand messaging, value proposition development, audience analysis, and competitive positioning strategy."
      ]
    },
    section2: {
      title: "2/ Content & Visual Identity:",
      items: [
        "We create consistent visual identity and content strategy that reflects your personal brand across all platforms and touchpoints.",
        "Our content strategy includes regular content creation, thought leadership development, and engagement tactics to build your online presence.",
        "Key elements include personal logo design, content templates, photography direction, and social media strategy."
      ]
    },
    approach: {
      description: "Our personal branding approach helps you build authentic connections and establish thought leadership in your industry. Here's our strategic approach to personal branding:",
      steps: [
        {
          title: "Brand Discovery:",
          description: "We work with you to identify your unique strengths, values, and goals to develop an authentic personal brand that resonates with your target audience."
        },
        {
          title: "Brand Development:",
          description: "We create your visual identity, messaging framework, and content strategy to ensure consistent brand representation across all platforms and interactions."
        },
        {
          title: "Brand Activation:",
          description: "We help you implement your personal brand strategy across all channels, providing ongoing support to maintain consistency and drive growth."
        }
      ]
    }
  }
];

export default serviceDetailsData;
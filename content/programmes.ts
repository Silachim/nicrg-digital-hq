/**
 * --------------------------------------------------------
 * NICRG Design System (NDS)
 * Content
 * Programmes
 *
 * Purpose:
 * Central content configuration for the
 * Programmes page.
 *
 * Part 1
 * • Hero
 * • Overview
 * • Categories
 *
 * --------------------------------------------------------
 */

import type { Category } from "@/components/programmes/types";

export const programmes = {
  hero: {
  badge: "NICRG Programmes",

  title:
    "Advancing Knowledge Through Collaborative Programmes",

  description:
    "NICRG develops research, education, and innovation programmes that strengthen institutions and communities.",

  primaryButton: {
    label: "Join NICRG",
    href: "/membership",
  },

  secondaryButton: {
    label: "Explore Programmes",
    href: "/programmes",
  },
},

 overview: {
  badge: "Programme Philosophy",

  title:
    "Research-Driven Programmes with Lasting Impact",

  description:
    "NICRG's programmes are intentionally designed to bridge research, policy, professional practice, and community development.",

  categories: [
    {
      title: "Research Excellence",
      description:
        "Promoting high-quality interdisciplinary research, innovation, evidence generation, and scholarly collaboration.",
      icon: "microscope",
    },
    {
      title: "Capacity Development",
      description:
        "Developing researchers, educators, professionals, institutions, and future leaders.",
      icon: "graduation",
    },
    {
      title: "Knowledge Exchange",
      description:
        "Facilitating conferences, seminars, webinars, publications, and scholarly dialogue.",
      icon: "book",
    },
    {
      title: "Strategic Partnerships",
      description:
        "Building productive collaborations with universities, governments, industries, and organizations.",
      icon: "handshake",
    },
  ] satisfies Category[],
},

categories: {
  badge: "Programme Categories",

  title:
    "Comprehensive Programmes Supporting Research and Development",

  description:
    "NICRG's institutional programmes provide multiple pathways for researchers, educators, policymakers, students, and organizations to engage in meaningful research, innovation, capacity building, and collaborative development.",

  categories: [
    {
      title: "Research Programmes",
      description:
        "Large-scale interdisciplinary research initiatives addressing educational innovation, policy, technology, curriculum, sustainability, and social development.",
      icon: "microscope",
    },
    {
      title: "Conferences & Events",
      description:
        "International conferences, academic seminars, policy dialogues, workshops, webinars, and professional networking events throughout the year.",
      icon: "globe",
    },
    {
      title: "Capacity Building",
      description:
        "Professional development programmes designed to strengthen research skills, leadership capacity, grant writing, academic publishing, and institutional excellence.",
      icon: "graduation",
    },
    {
      title: "Grants & Fellowships",
      description:
        "Competitive funding opportunities, fellowships, scholarships, mobility programmes, and institutional research support initiatives.",
      icon: "landmark",
    },
    {
      title: "Community Engagement",
      description:
        "Community-based research, outreach initiatives, public engagement programmes, and collaborative projects that create measurable social impact.",
      icon: "users",
    },
    {
      title: "Policy & Advisory Services",
      description:
        "Evidence-informed policy engagement, institutional consulting, advisory services, and research translation supporting decision-makers across sectors.",
      icon: "book",
    },
  ] satisfies Category[],
},
   features: {
    badge: "Flagship Programmes",

    title:
      "Driving Research Excellence Through Signature Initiatives",

    description:
      "NICRG's flagship programmes serve as strategic platforms for advancing research, strengthening institutions, fostering collaboration, and developing the next generation of scholars and educational leaders.",

    features: [
      {
        title: "NICRG Research Excellence Initiative",

        description:
          "A multidisciplinary programme supporting innovative research projects, collaborative investigations, publication excellence, and evidence-informed solutions addressing national and global educational priorities.",

        category: "Research",
      },

      {
        title: "Emerging Researchers Academy",

        description:
          "An intensive mentorship and capacity-building programme designed to prepare postgraduate students and early-career researchers for successful academic and professional careers.",

        category: "Capacity Building",
      },

      {
        title: "International Conference Series",

        description:
          "Annual conferences, policy forums, and scholarly symposia that connect researchers, practitioners, governments, and development partners across multiple disciplines.",

        category: "Conference",
      },

      {
        title: "Research Grant Development Programme",

        description:
          "Practical training and institutional support helping researchers develop competitive grant proposals, build collaborative teams, and secure sustainable research funding.",

        category: "Grant Support",
      },

      {
        title: "Education Policy Dialogue",

        description:
          "A recurring programme that brings together policymakers, researchers, school leaders, and civil society organizations to translate research evidence into actionable public policy.",

        category: "Policy",
      },

      {
        title: "Community Research Partnership",

        description:
          "Collaborative initiatives connecting researchers with communities to co-design solutions, improve educational outcomes, and promote sustainable local development.",

        category: "Community",
      },
    ],
  },

  statistics: {
    badge: "Programme Impact",

    title:
      "Growing Impact Through Research, Collaboration, and Innovation",

    description:
      "NICRG continues to expand its reach through research-driven programmes, strategic partnerships, institutional collaborations, and professional development initiatives.",

    metrics: [
      {
        value: "25+",

        label: "Institutional Programmes",

        description:
          "Comprehensive programmes supporting research, innovation, capacity development, and policy engagement.",
      },

      {
        value: "5,000+",

        label: "Participants Reached",

        description:
          "Researchers, educators, professionals, students, and policymakers engaged through NICRG initiatives.",
      },

      {
        value: "30+",

        label: "Strategic Partnerships",

        description:
          "Collaborations with universities, government agencies, NGOs, industries, and international organizations.",
      },

      {
        value: "15+",

        label: "Countries Engaged",

        description:
          "Regional and international participation across Africa and the global research community.",
      },
    ],
  },

  timeline: {
    badge: "Programme Journey",

    title:
      "Building Sustainable Institutional Growth",

    description:
      "NICRG continues to evolve through carefully planned programmes that strengthen research, partnerships, institutional capacity, and societal impact.",

    items: [
      {
        year: "2025",

        title: "Institutional Launch",

        description:
          "Formal establishment of NICRG with a strategic commitment to advancing interdisciplinary research, innovation, and capacity development.",

        status: "Completed",
      },

      {
        year: "2026",

        title: "Programme Expansion",

        description:
          "Introduction of flagship research initiatives, conferences, mentorship programmes, and institutional partnerships across multiple sectors.",

        status: "Active",
      },

      {
        year: "2027",

        title: "Continental Collaboration",

        description:
          "Expansion of collaborative programmes across Africa through strategic alliances with universities, research institutes, and development organizations.",

        status: "Planning",
      },

      {
        year: "2028",

        title: "Global Research Network",

        description:
          "Strengthening international engagement by connecting researchers, institutions, and innovation ecosystems worldwide.",

        status: "Emerging",
      },

      {
        year: "2030",

        title: "Global Centre of Excellence",

        description:
          "Position NICRG as a globally recognized centre for research excellence, policy engagement, institutional leadership, and sustainable development.",

        status: "Vision",
      },
      
    ],
  }, 
  impact: {
    badge: "Programme Impact",

    title:
      "Creating Measurable and Sustainable Change",

    description:
      "NICRG programmes are designed to generate measurable outcomes that strengthen research ecosystems, improve institutional capacity, influence public policy, and create lasting societal impact through evidence-based collaboration and innovation.",

    impacts: [
      {
        title: "Strengthening Research Capacity",

        description:
          "Supporting researchers, educators, and institutions through mentorship, collaborative projects, research training, and professional development that enhance research productivity and academic excellence.",

        outcome: "Research Excellence",
      },

      {
        title: "Influencing Educational Policy",

        description:
          "Translating high-quality research into practical recommendations that inform educational policies, institutional reforms, and evidence-based decision-making.",

        outcome: "Policy Impact",
      },

      {
        title: "Empowering Communities",

        description:
          "Connecting research with communities through outreach initiatives, participatory research, and locally relevant solutions that improve educational and social outcomes.",

        outcome: "Community Development",
      },

      {
        title: "Building Strategic Partnerships",

        description:
          "Establishing collaborative relationships with universities, governments, development agencies, industries, and international organizations to maximize collective impact.",

        outcome: "Global Collaboration",
      },

      {
        title: "Developing Future Leaders",

        description:
          "Preparing emerging researchers, professionals, and institutional leaders through leadership development, mentorship, and capacity-building programmes.",

        outcome: "Leadership Development",
      },

      {
        title: "Promoting Sustainable Innovation",

        description:
          "Encouraging innovative solutions, interdisciplinary collaboration, and responsible research practices that contribute to sustainable development and national transformation.",

        outcome: "Innovation",
      },
    ],
  },

  testimonial: {
    quote:
      "NICRG programmes are more than academic activities. They are carefully designed platforms for developing people, strengthening institutions, generating knowledge, and creating sustainable impact across communities.",

    author:
      "National Institute for Collaborative Research and Growth",

    title:
      "Institutional Programme Philosophy",

    organization:
      "NICRG",
  },

 callout: {
  badge: "Join Our Programmes",

  title:
    "Collaborate. Innovate. Transform Lives.",

  description:
    "Whether you are a researcher, educator, policymaker, development partner, student, institution, or community organization, NICRG provides opportunities to collaborate, learn, innovate, and contribute to sustainable research and societal development.",

  primaryButton: {
    label: "Become a Partner",
    href: "/partnerships",
  },

  secondaryButton: {
    label: "Explore Opportunities",
    href: "/programmes",
  },
},

cta: {
  title:
    "Shape the Future Through NICRG Programmes",

  description:
    "Join a growing network of researchers, institutions, educators, professionals, policymakers, and development partners committed to advancing knowledge, strengthening capacity, and transforming society through collaborative research and innovation.",

  primaryButton: {
    label: "Join NICRG",
    href: "/membership",
  },

  secondaryButton: {
    label: "Contact Our Team",
    href: "/contact",
  },
},
};
/**
 * CENTRALIZED TEMPLATE CONTENT
 * ---------------------------------------------------------------------------
 * Swap every string, placeholder, link, schedule item, and credit in this file
 * to customize the entire VTuber portfolio for a new client.
 * No external image URLs are used anywhere — every visual slot renders an
 * <ImagePlaceholder /> using the label, size, and aspectRatio defined here.
 */

export const siteContent = {
  meta: {
    vtuberName: "Your VTuber Name",
    tagline: "Your Tagline Here",
    email: "business@yourvtuber.example",
  },

  navbar: {
    logo: {
      label: "Your Logo Here",
      size: "140x40",
      aspectRatio: "7/2",
    },
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Model", href: "#model" },
      { label: "Schedule", href: "#schedule" },
      { label: "Streams", href: "#streams" },
      { label: "Merch", href: "#merch" },
      { label: "Support", href: "#support" },
      { label: "Contact", href: "#contact" },
    ],
    watchLiveLabel: "Watch Live",
    watchLiveHref: "#streams",
  },

  hero: {
    isLive: true,
    liveLabel: "LIVE NOW",
    offlineLabel: "OFFLINE",
    streamStatusNote: "Placeholder Stream Title — Playing Featured Game",
    name: "Your VTuber Name",
    tagline: "Your Tagline Here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Replace this short intro with your character hook, streaming vibe, and what viewers can expect on stream.",
    avatar: {
      label: "Avatar / Model Render",
      size: "800x1200",
      aspectRatio: "2/3",
    },
    background: {
      label: "Hero Background",
      size: "1920x1080",
      aspectRatio: "16/9",
    },
    primaryCta: {
      label: "Watch Stream",
      href: "#streams",
    },
    secondaryCta: {
      label: "Follow",
      href: "#contact",
    },
    scrollIndicator: "Scroll Down",
  },

  socials: [
    {
      id: "youtube",
      name: "YouTube",
      handle: "Your Social Handle",
      url: "#contact",
    },
    {
      id: "twitch",
      name: "Twitch",
      handle: "Your Social Handle",
      url: "#contact",
    },
    {
      id: "twitter",
      name: "X / Twitter",
      handle: "Your Social Handle",
      url: "#contact",
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "Your Social Handle",
      url: "#contact",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "Your Social Handle",
      url: "#contact",
    },
    {
      id: "discord",
      name: "Discord",
      handle: "Your Social Handle",
      url: "#community",
    },
    {
      id: "kick",
      name: "Kick",
      handle: "Your Social Handle",
      url: "#contact",
    },
  ],

  stats: [
    {
      id: "subscribers",
      label: "Subscribers",
      value: 125000,
      suffix: "+",
    },
    {
      id: "followers",
      label: "Followers",
      value: 240000,
      suffix: "+",
    },
    {
      id: "streams",
      label: "Total Streams",
      value: 480,
      suffix: "",
    },
    {
      id: "hours",
      label: "Hours Streamed",
      value: 1920,
      suffix: "+",
    },
  ],

  about: {
    eyebrow: "Character Profile",
    heading: "About & Lore",
    subtitle:
      "Introduce your persona, lore backstory, and fun trivia for new visitors and sponsors.",
    image: {
      label: "Character Illustration",
      size: "800x1000",
      aspectRatio: "4/5",
    },
    loreHeading: "Character Lore",
    loreParagraph:
      "Write your character lore here... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.",
    profileFields: [
      { label: "Name", value: "Your VTuber Name" },
      { label: "Debut Date", value: "Month DD, YYYY" },
      { label: "Birthday", value: "Month DD" },
      { label: "Age", value: "Placeholder Age" },
      { label: "Height", value: "XXX cm / X'X\"" },
      { label: "Species / Origin", value: "Placeholder Species / Realm" },
      { label: "Zodiac", value: "Placeholder Zodiac" },
      { label: "Fan Name", value: "Your Fan Name" },
      { label: "Hobbies", value: "Gaming, Singing, Sketching" },
      { label: "Likes", value: "Placeholder Likes, Cozy Nights" },
      { label: "Dislikes", value: "Placeholder Dislikes, Lag" },
      { label: "Favorite Games", value: "RPGs, Rhythm, Indie Horror" },
      { label: "Language", value: "English / Bilingual" },
      { label: "Mascot / Companion", value: "Your Mascot Name" },
    ],
  },

  modelShowcase: {
    eyebrow: "Live2D & Assets",
    heading: "Model Showcase",
    subtitle:
      "Preview full-body rigging, facial expressions, alternate outfits, and channel emotes.",
    creditLine: "Model by [Artist], Rigged by [Rigger]",
    tabs: [
      { id: "fullbody", label: "Full Body" },
      { id: "expressions", label: "Expressions" },
      { id: "outfits", label: "Outfits" },
      { id: "emotes", label: "Emotes" },
    ],
    fullBody: {
      image: {
        label: "Full Body Model Render",
        size: "1000x1600",
        aspectRatio: "5/8",
      },
      title: "Default 2.0 Live2D Showcase",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Highlight physics toggles, ear/tail tracking, vBridger mouth tracking, and animated accessories here.",
      highlights: [
        "Full VBridger ARKit Facial Tracking",
        "4+ Toggleable Hair & Outfit Accessories",
        "Custom Idle & Physics Animations",
        "High-Resolution 4K Canvas Rig",
      ],
    },
    expressions: [
      { id: "exp-1", label: "Emote / Expression 1", size: "500x500", mood: "Happy" },
      { id: "exp-2", label: "Emote / Expression 2", size: "500x500", mood: "Hype" },
      { id: "exp-3", label: "Emote / Expression 3", size: "500x500", mood: "Smug" },
      { id: "exp-4", label: "Emote / Expression 4", size: "500x500", mood: "Shocked" },
      { id: "exp-5", label: "Emote / Expression 5", size: "500x500", mood: "Shy" },
      { id: "exp-6", label: "Emote / Expression 6", size: "500x500", mood: "Angry" },
      { id: "exp-7", label: "Emote / Expression 7", size: "500x500", mood: "Sleepy" },
      { id: "exp-8", label: "Emote / Expression 8", size: "500x500", mood: "Heart Eyes" },
    ],
    outfits: [
      {
        id: "casual",
        tag: "Casual",
        title: "Casual Streetwear Outfit",
        description: "Comfy hoodie and everyday accessories for chill chatting streams.",
        image: { label: "Casual Outfit Render", size: "800x1200", aspectRatio: "2/3" },
      },
      {
        id: "stream",
        tag: "Stream",
        title: "Signature Main Outfit",
        description: "Primary debut outfit with signature neon motifs and mascot pins.",
        image: { label: "Stream Outfit Render", size: "800x1200", aspectRatio: "2/3" },
      },
      {
        id: "special",
        tag: "Special",
        title: "Anniversary / Gala Outfit",
        description: "Special occasion outfit unlocked for milestone celebrations and concerts.",
        image: { label: "Special Outfit Render", size: "800x1200", aspectRatio: "2/3" },
      },
    ],
    emotes: [
      { id: "emote-1", label: "Emote 1", size: "112x112" },
      { id: "emote-2", label: "Emote 2", size: "112x112" },
      { id: "emote-3", label: "Emote 3", size: "112x112" },
      { id: "emote-4", label: "Emote 4", size: "112x112" },
      { id: "emote-5", label: "Emote 5", size: "112x112" },
      { id: "emote-6", label: "Emote 6", size: "112x112" },
      { id: "emote-7", label: "Emote 7", size: "112x112" },
      { id: "emote-8", label: "Emote 8", size: "112x112" },
    ],
  },

  schedule: {
    eyebrow: "Weekly Lineup",
    heading: "Stream Schedule",
    subtitle:
      "Update your recurring weekly broadcast slots below. Visitors can also export the schedule to their calendar.",
    timezoneNote: "All stream times are in EST (UTC-5) — Placeholder Timezone",
    addToCalendarLabel: "Add to Calendar",
    calendarToast: "Schedule (.ics) downloaded! Replace times in src/content.js for your timezone.",
    days: [
      {
        day: "Monday",
        shortDay: "MON",
        time: "7:00 PM EST",
        title: "Cozy Variety Kickoff",
        category: "Just Chatting",
        isOffline: false,
      },
      {
        day: "Tuesday",
        shortDay: "TUE",
        time: "8:00 PM EST",
        title: "Story RPG Playthrough",
        category: "Gaming",
        isOffline: false,
      },
      {
        day: "Wednesday",
        shortDay: "WED",
        time: "Offline / Rest",
        title: "Vocal Practice & Prep",
        category: "Rest Day",
        isOffline: true,
      },
      {
        day: "Thursday",
        shortDay: "THU",
        time: "7:30 PM EST",
        title: "Acoustic Karaoke Night",
        category: "Singing",
        isOffline: false,
      },
      {
        day: "Friday",
        shortDay: "FRI",
        time: "9:00 PM EST",
        title: "Spooky Indie Marathon",
        category: "Horror",
        isOffline: false,
      },
      {
        day: "Saturday",
        shortDay: "SAT",
        time: "6:00 PM EST",
        title: "Collab Party Games",
        category: "Collab",
        isOffline: false,
      },
      {
        day: "Sunday",
        shortDay: "SUN",
        time: "5:00 PM EST",
        title: "Sketching & Fan Art Review",
        category: "Art",
        isOffline: false,
      },
    ],
  },

  streams: {
    eyebrow: "Broadcast Archive",
    heading: "Content & Streams",
    subtitle:
      "Showcase recent VODs, viral highlights, and vertical shorts in one organized media hub.",
    tabs: [
      { id: "videos", label: "Latest Videos" },
      { id: "clips", label: "Highlights / Clips" },
      { id: "shorts", label: "Shorts" },
    ],
    items: {
      videos: [
        {
          id: "vid-1",
          title: "Placeholder Stream VOD Title — Full Playthrough Part 1",
          views: "42K views",
          date: "2 days ago",
          duration: "2:45:10",
          thumbnail: { label: "Stream Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
        {
          id: "vid-2",
          title: "Placeholder Debut / Outfit Reveal Special Broadcast",
          views: "89K views",
          date: "1 week ago",
          duration: "1:52:30",
          thumbnail: { label: "Stream Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
        {
          id: "vid-3",
          title: "Placeholder Midnight Karaoke & Q&A Session",
          views: "31K views",
          date: "2 weeks ago",
          duration: "3:12:04",
          thumbnail: { label: "Stream Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
      ],
      clips: [
        {
          id: "clip-1",
          title: "Placeholder Hilarious Jump Scare Reaction Clip",
          views: "115K views",
          date: "3 days ago",
          duration: "0:48",
          thumbnail: { label: "Highlight Clip Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
        {
          id: "clip-2",
          title: "Placeholder Clutch Boss Fight Moment",
          views: "64K views",
          date: "6 days ago",
          duration: "0:55",
          thumbnail: { label: "Highlight Clip Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
        {
          id: "clip-3",
          title: "Placeholder Out-of-Context Collab Moment",
          views: "78K views",
          date: "10 days ago",
          duration: "0:37",
          thumbnail: { label: "Highlight Clip Thumbnail", size: "1280x720", aspectRatio: "16/9" },
        },
      ],
      shorts: [
        {
          id: "short-1",
          title: "Placeholder 30-Second Model Toggle Showcase",
          views: "210K views",
          date: "1 day ago",
          duration: "0:32",
          thumbnail: { label: "Short Thumbnail", size: "1080x1920", aspectRatio: "9/16" },
        },
        {
          id: "short-2",
          title: "Placeholder Vocal Cover Preview",
          views: "145K views",
          date: "4 days ago",
          duration: "0:45",
          thumbnail: { label: "Short Thumbnail", size: "1080x1920", aspectRatio: "9/16" },
        },
        {
          id: "short-3",
          title: "Placeholder Lore Teaser Animation",
          views: "190K views",
          date: "1 week ago",
          duration: "0:28",
          thumbnail: { label: "Short Thumbnail", size: "1080x1920", aspectRatio: "9/16" },
        },
        {
          id: "short-4",
          title: "Placeholder Chat Said What?!",
          views: "98K views",
          date: "2 weeks ago",
          duration: "0:22",
          thumbnail: { label: "Short Thumbnail", size: "1080x1920", aspectRatio: "9/16" },
        },
      ],
    },
  },

  categories: {
    eyebrow: "What Happens On Stream",
    heading: "Games & Content Categories",
    subtitle:
      "Highlight your core broadcast pillars so brands and new viewers immediately know your vibe.",
    items: [
      {
        id: "gaming",
        icon: "gamepad",
        title: "Gaming",
        description: "Story-driven RPGs, indie gems, competitive co-op, and community challenges.",
      },
      {
        id: "singing",
        icon: "mic",
        title: "Singing",
        description: "Unarchived karaoke nights, original cover releases, and acoustic jams.",
      },
      {
        id: "chatting",
        icon: "message",
        title: "Just Chatting",
        description: "Cozy coffee mornings, tier lists, lore talks, and community catch-ups.",
      },
      {
        id: "art",
        icon: "palette",
        title: "Art",
        description: "Live sketching sessions, emote doodles, and fan art showcase reviews.",
      },
      {
        id: "horror",
        icon: "ghost",
        title: "Horror",
        description: "Late-night indie horror marathons with heart-rate tracker chaos.",
      },
      {
        id: "collabs",
        icon: "users",
        title: "Collabs",
        description: "Chaotic party games, podcasts, and crossover events with creator friends.",
      },
    ],
  },

  fanArt: {
    eyebrow: "Community Showcase",
    heading: "Fan Art Gallery",
    subtitle:
      "Click any artwork card to inspect it in the lightbox. Replace placeholders with community illustrations.",
    submitButtonLabel: "Submit Fan Art",
    artTag: "#YourFanArtTag",
    submitModalTitle: "How to Submit Fan Art",
    submitModalBody:
      "Post your illustration on X/Twitter or Discord using the hashtag #YourFanArtTag! Include your social handle so we can credit you on stream and in this gallery.",
    submitModalCloseLabel: "Got It",
    artistPrefix: "Artist:",
    items: [
      {
        id: "art-1",
        label: "Fan Art 1",
        size: "900x1200",
        aspectRatio: "3/4",
        artist: "@FanArtist1",
        title: "Placeholder Cozy Stream Illustration",
      },
      {
        id: "art-2",
        label: "Fan Art 2",
        size: "1000x1000",
        aspectRatio: "1/1",
        artist: "@FanArtist2",
        title: "Placeholder Neon Portrait",
      },
      {
        id: "art-3",
        label: "Fan Art 3",
        size: "1200x900",
        aspectRatio: "4/3",
        artist: "@FanArtist3",
        title: "Placeholder Mascot Picnic Scene",
      },
      {
        id: "art-4",
        label: "Fan Art 4",
        size: "800x1100",
        aspectRatio: "8/11",
        artist: "@FanArtist4",
        title: "Placeholder Concert Stage Poster",
      },
      {
        id: "art-5",
        label: "Fan Art 5",
        size: "1000x1000",
        aspectRatio: "1/1",
        artist: "@FanArtist5",
        title: "Placeholder Chibi Sticker Sheet",
      },
      {
        id: "art-6",
        label: "Fan Art 6",
        size: "900x1200",
        aspectRatio: "3/4",
        artist: "@FanArtist6",
        title: "Placeholder Cyber Outfit Concept",
      },
      {
        id: "art-7",
        label: "Fan Art 7",
        size: "1200x800",
        aspectRatio: "3/2",
        artist: "@FanArtist7",
        title: "Placeholder Wallpaper Banner",
      },
      {
        id: "art-8",
        label: "Fan Art 8",
        size: "900x1100",
        aspectRatio: "9/11",
        artist: "@FanArtist8",
        title: "Placeholder Anniversary Celebration",
      },
    ],
  },

  merch: {
    eyebrow: "Official Goods",
    heading: "Merch Store Preview",
    subtitle:
      "Preview upcoming drops, acrylic stands, apparel, and digital voice packs. UI-only showcase ready for your shop links.",
    buyButtonLabel: "Buy",
    demoToastMessage: "Demo Preview — Link your external merch store URL in src/content.js.",
    products: [
      {
        id: "merch-1",
        name: "Placeholder Neon Hoodie",
        price: "$58.00",
        badge: "Best Seller",
        image: { label: "Merch Product Image", size: "600x600", aspectRatio: "1/1" },
      },
      {
        id: "merch-2",
        name: "Placeholder Acrylic Standee",
        price: "$22.00",
        badge: "Limited",
        image: { label: "Merch Product Image", size: "600x600", aspectRatio: "1/1" },
      },
      {
        id: "merch-3",
        name: "Placeholder Desk Mat XL",
        price: "$36.00",
        badge: "New Drop",
        image: { label: "Merch Product Image", size: "600x600", aspectRatio: "1/1" },
      },
      {
        id: "merch-4",
        name: "Placeholder Mascot Plushie",
        price: "$32.00",
        badge: "Pre-Order",
        image: { label: "Merch Product Image", size: "600x600", aspectRatio: "1/1" },
      },
    ],
  },

  support: {
    eyebrow: "Become a Patron",
    heading: "Support & Membership Tiers",
    subtitle:
      "Help keep the streams cozy and unlock custom channel emotes, loyalty badges, and member-only perks.",
    donateButtonLabel: "Donate / Tip",
    joinButtonLabel: "Join Membership",
    demoToastMessage: "Demo Action — Add your membership or tipping URL in src/content.js.",
    tiers: [
      {
        id: "tier-1",
        name: "Tier 1 — Starlight",
        price: "$4.99",
        period: "/ month",
        featured: false,
        description: "A great way to show support and unlock chat essentials.",
        perks: [
          "Custom loyalty chat badge",
          "Access to 8+ channel emotes",
          "Member-only Discord role",
          "Priority in community polls",
        ],
      },
      {
        id: "tier-2",
        name: "Tier 2 — Supernova",
        price: "$9.99",
        period: "/ month",
        featured: true,
        badge: "Most Popular",
        description: "Extra perks, behind-the-scenes previews, and monthly hangouts.",
        perks: [
          "All Tier 1 Starlight perks",
          "Bonus animated & seasonal emotes",
          "Monthly member-only watch party",
          "Early access to outfit & cover WIPs",
          "Monthly digital phone wallpaper",
        ],
      },
      {
        id: "tier-3",
        name: "Tier 3 — Celestial",
        price: "$24.99",
        period: "/ month",
        featured: false,
        description: "Ultimate supporter tier with exclusive recognition and VIP rewards.",
        perks: [
          "All Tier 2 Supernova perks",
          "Name listed in stream end-credits",
          "Quarterly signed digital postcard",
          "VIP Discord voice hangout invite",
          "10% discount code on merch drops",
        ],
      },
    ],
  },

  community: {
    eyebrow: "Hangout Hub",
    heading: "Join the Community",
    subtitle:
      "Connect with fellow fans between streams for watch parties, fan art sharing, and schedule alerts.",
    discordCard: {
      serverName: "Your VTuber Community Server",
      fanNameLabel: "Fan Name:",
      fanName: "Your Fan Name",
      memberCount: "14,200+ Members",
      onlineCount: "1,450 Online",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Get instant go-live pings, share memes, and join game nights.",
      inviteLabel: "Join Discord Server",
      inviteHref: "#contact",
    },
    rulesHeading: "Community Rules",
    rules: [
      "Be kind, respectful, and welcoming to everyone in chat and Discord.",
      "No spam, self-promotion, or unsolicited backseating unless asked.",
      "Keep personal privacy safe — do not share doxxing or private info.",
      "Follow platform Terms of Service and moderator instructions.",
      "Keep topics cozy and avoid trauma-dumping or heated drama.",
    ],
  },

  faq: {
    eyebrow: "Need Info?",
    heading: "Frequently Asked Questions",
    subtitle: "Quick answers for viewers, artists, and prospective brand partners.",
    items: [
      {
        id: "faq-1",
        question: "Placeholder Question 1: When do you usually stream?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Check the weekly schedule section above or join the Discord server for real-time go-live notifications.",
      },
      {
        id: "faq-2",
        question: "Placeholder Question 2: Who created your Live2D model and rigging?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Full artist, rigger, and overlay credits are listed in the Model Showcase and Footer sections.",
      },
      {
        id: "faq-3",
        question: "Placeholder Question 3: Are you open to collaborations with other VTubers?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Yes! Please use the Contact form below with the 'Collab' subject to pitch ideas.",
      },
      {
        id: "faq-4",
        question: "Placeholder Question 4: Can I make clips or fan art from your streams?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fan art, edits, and clips are always welcome! Tag your creations with #YourFanArtTag.",
      },
      {
        id: "faq-5",
        question: "Placeholder Question 5: What specs and streaming gear do you use?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. List your microphone, audio interface, tracking device, and PC specs here.",
      },
      {
        id: "faq-6",
        question: "Placeholder Question 6: How can sponsors reach out for business inquiries?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reach out anytime via the Business Inquiries button or directly at business@yourvtuber.example.",
      },
    ],
  },

  sponsors: {
    eyebrow: "Partnerships",
    heading: "Sponsors & Collabs",
    subtitle:
      "Showcase trusted brand partners, sponsored game campaigns, and creator collaborations.",
    logos: [
      { id: "sp-1", label: "Sponsor Logo", size: "240x90", aspectRatio: "8/3" },
      { id: "sp-2", label: "Sponsor Logo", size: "240x90", aspectRatio: "8/3" },
      { id: "sp-3", label: "Sponsor Logo", size: "240x90", aspectRatio: "8/3" },
      { id: "sp-4", label: "Sponsor Logo", size: "240x90", aspectRatio: "8/3" },
      { id: "sp-5", label: "Sponsor Logo", size: "240x90", aspectRatio: "8/3" },
    ],
    pastCollabsHeading: "Past Collaborations",
    pastCollabs: [
      {
        title: "Placeholder Brand Campaign 2026",
        role: "Sponsored Stream & Custom Overlay",
      },
      {
        title: "Placeholder Indie Game Showcase",
        role: "Early-Access Launch Broadcast",
      },
      {
        title: "Placeholder Charity Relay Event",
        role: "Co-Host & Fundraising Goal Milestone",
      },
    ],
    businessCta: {
      heading: "Business Inquiries",
      description:
        "Interested in sponsored streams, product integrations, voice work, or event appearances?",
      buttonLabel: "Business Inquiries",
      email: "business@yourvtuber.example",
    },
  },

  contact: {
    eyebrow: "Get In Touch",
    heading: "Contact & Socials",
    subtitle:
      "Send a message for collaborations, sponsorships, or general inquiries. Front-end validation demo (no backend).",
    subjects: ["Collab", "Sponsorship", "Business", "General"],
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your Name or Brand",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      emailHint: "Format: you@example.com",
      subjectLabel: "Subject",
      messageLabel: "Message",
      messagePlaceholder: "Tell us about your collab idea, campaign, or question...",
      submitLabel: "Send Message",
      successTitle: "Message Validated & Ready!",
      successBody:
        "This is a static demo template (no backend). In production, connect this form to Formspree, Web3Forms, or your preferred email endpoint.",
      resetLabel: "Send Another Message",
      validation: {
        nameRequired: "Please enter your name or brand.",
        nameMin: "Name must be at least 2 characters.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Enter an email address in the format you@example.com.",
        subjectRequired: "Please choose a subject from the dropdown.",
        messageRequired: "Please write a short message.",
        messageMin: "Message must be at least 10 characters.",
      },
    },
    socialHeading: "Connect Across Platforms",
    directEmailLabel: "Direct Business Email",
  },

  footer: {
    logo: {
      label: "Your Logo Here",
      size: "140x40",
      aspectRatio: "7/2",
    },
    tagline:
      "Your Tagline Here — Reusable single-page VTuber portfolio template built with React, Tailwind CSS, and Framer Motion.",
    quickLinksHeading: "Quick Links",
    socialsHeading: "Follow Along",
    credits: "Model by [Artist] • Rigged by [Rigger] • Branding by [Designer]",
    copyright: "© 2026 Your VTuber Name. All rights reserved.",
    templateCredit: "Template by Your Name",
  },
};

import { Language, ValueItem, FounderStory, ProgramItem } from "../types";

export interface TranslationData {
  motto: string;
  tagline: string;
  subLocation: string;
  nav: {
    home: string;
    about: string;
    programs: string;
    testimonies: string;
    contact: string;
    admin: string;
    getHelp: string;
    emergency: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    getHelpBtn: string;
    ourProgramsBtn: string;
    marqueeText: string;
    foundersIntroPre: string;
    foundersIntroTitle: string;
    foundersIntroP1: string;
    foundersIntroP2: string;
    foundersIntroBtn: string;
    valuesTitle: string;
    valuesSubtitle: string;
    values: ValueItem[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtn: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    foundersTitle: string;
    foundersSubtitle: string;
    founders: FounderStory[];
    promiseTitle: string;
    promiseP1: string;
    promiseP2: string;
    promiseItems: { title: string; desc: string }[];
    verifiedTag: string;
    milestoneTitle: string;
  };
  programs: {
    badge: string;
    title: string;
    subtitle: string;
    items: ProgramItem[];
    needHelpNotice: string;
    contactCta: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    privacyBannerTitle: string;
    privacyBannerText: string;
    emergencyBannerTitle: string;
    emergencyBannerText: string;
    hospitalList: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      anonymousOption: string;
      contactMethodLabel: string;
      contactMethodPlaceholder: string;
      phoneOrEmail: string;
      topicLabel: string;
      topicOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submitting: string;
      successTitle: string;
      successMsg: string;
      sendAnother: string;
    };
    directReach: {
      title: string;
      locationTitle: string;
      locationDesc: string;
      phoneTitle: string;
      phoneDesc: string;
      emailTitle: string;
      emailDesc: string;
      hoursTitle: string;
      hoursDesc: string;
    };
  };
  humura: {
    title: string;
    subtitle: string;
    meaning: string;
    status: string;
    welcomeMsg: string;
    inputPlaceholder: string;
    sendBtn: string;
    disclaimer: string;
    quickPrompts: string[];
    crisisHelpBtn: string;
    contactFormBtn: string;
  };
  dailyVerse: {
    title: string;
    subtitle: string;
    verses: { text: string; reference: string; theme: string }[];
    nextVerseBtn: string;
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    crisisHotlineTitle: string;
    crisisHotlineText: string;
    hospitalBridgeTitle: string;
    hospitalBridgeText: string;
    truthBadge: string;
    allRights: string;
  };
}

export const translations: Record<Language, TranslationData> = {
  en: {
    motto: "A person's past does not have to decide their future.",
    tagline: "A youth-led movement helping young people and families fight the crisis of drug abuse — built on radical honesty, faith, and second chances.",
    subLocation: "Saved to Serve · Kigali, Rwanda",
    nav: {
      home: "Home",
      about: "About Us",
      programs: "Our Programs",
      testimonies: "Testimonies",
      contact: "Contact & Help",
      admin: "Admin Portal",
      getHelp: "Get Help Now",
      emergency: "Crisis Hotline",
    },
    home: {
      heroTitle: "A person's past does not have to decide their future.",
      heroSubtitle: "A youth-led movement helping young people and families fight the crisis of drug abuse — built on radical honesty, faith, and second chances.",
      getHelpBtn: "Get Help Now",
      ourProgramsBtn: "Our Programs",
      marqueeText: "A person's past does not have to decide their future.",
      foundersIntroPre: "A word from the co-founders",
      foundersIntroTitle: "We were saved from addiction, so now we live to serve.",
      foundersIntroP1: "We are Manishimwe Emmanuel and Bugingo Innocent. Each of us spent more than ten years trapped in drug addiction, and each of us lost things we can never fully get back. We rebuilt slowly — through faith, learning, and people who refused to give up on us. SAVED TO SERVE is how we hand that same chance forward.",
      foundersIntroP2: "You will find no fake numbers here, no manufactured testimonies, and no stock photos pretending to be recovery. Only the truth, and a real next step.",
      foundersIntroBtn: "Read our story",
      valuesTitle: "Our seven core values",
      valuesSubtitle: "The principles our leaders follow daily to keep this work honest and rooted in real community change.",
      values: [
        { title: "Truth", desc: "Honest about how hard recovery is, and about human limits." },
        { title: "Compassion", desc: "Deep respect and love for broken people. Never blame." },
        { title: "Responsibility", desc: "Taking absolute charge of your own healing and choices." },
        { title: "Hope", desc: "A fierce belief that permanent change is fully possible." },
        { title: "Restoration", desc: "Rebuilding broken pieces of a life into new purpose." },
        { title: "Service", desc: "Once you are stable, reach back and help the next person." },
        { title: "Community", desc: "Clean, healthy friendships that protect and uplift." },
      ],
      ctaTitle: "You don't have to face this alone.",
      ctaSubtitle: "Whether you need a confidential conversation, immediate hospital guidance, or peer support in Kigali, we are ready.",
      ctaBtn: "Get Help Now",
    },
    about: {
      badge: "The Co-Founders & The Mandate",
      title: "Born From Darkness, Bound to Serve",
      subtitle: "We are not distant theorists. We are two men from Kigali who spent over a decade each in the deepest valleys of chemical dependency before finding life again.",
      foundersTitle: "Two Paths, One Collective Calling",
      foundersSubtitle: "Read the real, unfiltered journeys of Manishimwe Emmanuel and Bugingo Innocent.",
      founders: [
        {
          name: "Manishimwe Emmanuel",
          role: "Co-Founder",
          yearsInAddiction: "10+ Years in Substance Abuse",
          quote: "I thought my youth was completely thrown away. But grace took my deepest shame and turned it into my life's highest calling.",
          storyParagraphs: [
            "For over a decade in Kigali, my life was dictated by drugs. I watched friendships crumble, educational dreams pause, and family trust erode to near nothing. The guilt of addiction is heavy; it tells you every morning that you are unworthy of a clean tomorrow.",
            "My recovery began not with a miraculous easy fix, but when a group of faithful mentors sat across from me, looked me in the eye without judgment, and said: 'Emmanuel, your past does not own you.' Slowly, with medical discipline, daily prayer, and transparent accountability, the chains broke.",
            "Today, as Co-Founder of STS, I walk directly into street corners, market alleys, and knock door-to-door across Kigali neighborhoods. We meet youth right where they are, speaking with zero sugarcoating: drugs will take everything you love, but you can walk out of that fire alive."
          ],
          currentFocus: "Co-Founder · Street outreach, door-to-door home visits, and youth recovery.",
        },
        {
          name: "Bugingo Innocent",
          role: "Founder of SAVED TO SERVE",
          yearsInAddiction: "11 Years in Chemical Dependency",
          quote: "Brokenness is not the end of your identity. It is simply the place where honesty begins.",
          storyParagraphs: [
            "Eleven years of dependency taught me how quickly isolation swallows a person. In Rwandan society, shame often forces young people and their families into hiding. Parents suffer in silence; youth feel like condemned outcasts.",
            "When I hit rock bottom, I finally had to surrender my pride and accept that I could not heal alone. Through clinical detox support, community restoration, and unyielding faith, I was given a fresh slate. Rebuilding the trust of those I hurt was painful and slow, but it was real.",
            "At SAVED TO SERVE, as Founder of SAVED TO SERVE, I focus on street outreach and door-to-door family visits. When parents are heartbroken behind closed doors, we knock, listen without judgment, and walk with them. There is always a way forward."
          ],
          currentFocus: "Founder of SAVED TO SERVE · Street outreach, door-to-door family restoration, and peer circles.",
        },
      ],
      promiseTitle: "Our Promise of Absolute Truth",
      promiseP1: "At SAVED TO SERVE, integrity is our spiritual and operational bedrock. We categorically refuse to exaggerate our impact or exploit vulnerable human beings for public relations.",
      promiseP2: "Addiction recovery is not a glamorous marketing campaign; it is a sacred, demanding battle for human souls.",
      promiseItems: [
        { title: "No Manufactured Statistics", desc: "We never invent inflated recovery percentages or false claims of overnight cures." },
        { title: "No Fake Testimonies", desc: "Every testimony shared is shared voluntarily, with explicit consent, reflecting real human beings." },
        { title: "No Deceptive Stock Photos", desc: "We refuse to use generic models pretending to be Rwandan youth in recovery." },
        { title: "Zero Shame & Total Confidentiality", desc: "Your identity, background, and confessions are guarded with unshakeable respect." },
      ],
      verifiedTag: "Verified resources will be added here through responsible review and with appropriate consent.",
      milestoneTitle: "Our Foundations in Kigali",
    },
    programs: {
      badge: "What We Do Daily",
      title: "Core Programs & Outreach Pillars",
      subtitle: "A structured, frontline approach meeting young people where they are — from street corridors and door-to-door visits to churches, secondary schools, and medical detoxification bridges.",
      items: [
        {
          id: "street-outreach",
          title: "Street Outreach",
          tagline: "Meeting youth directly in street corners, alleys, and market gathering points",
          description: "Emmanuel and Innocent walk directly into Kigali neighborhoods, dark corners, and street corridors where young people gather. With no condemnation, they share their own past of 10+ years trapped on the streets, listen to untold stories, distribute hydration and sustenance, and extend an immediate hand of recovery.",
          keyActivities: [
            "Day and night walking sweeps through hotspot streets and alleys across Kigali",
            "Direct peer-to-peer intervention and active listening without police or social stigma",
            "Immediate emergency transport bridge for youths desiring medical detox or shelter",
            "Distribution of clean hydration, basic sustenance, and direct STS crisis contacts"
          ],
          impactMetric: "Weekly street sweeps connecting directly with unreached youths",
          targetAudience: "Youth on the streets, unhoused individuals, and youth in active crisis",
          iconName: "Footprints",
        },
        {
          id: "door-to-door-outreach",
          title: "Door-to-Door Outreach",
          tagline: "Confidential home-by-home visits bringing hope to silent families",
          description: "In many Rwandan homes, addiction is hidden behind closed gates due to heavy family shame and fear of neighborhood exposure. Through door-to-door visits, our co-founders knock with respect, sitting in living rooms to listen to desperate parents, de-escalate household trauma, and reach youths isolated inside their rooms.",
          keyActivities: [
            "Disconnecting stigma by visiting households in quiet dignity and complete confidentiality",
            "Private living-room consultations with exhausted parents and overwhelmed siblings",
            "Direct one-on-one encouragement for youths hiding their struggles behind closed doors",
            "Establishing customized in-home recovery steps, crisis protocols, and regular follow-ups"
          ],
          impactMetric: "Hundreds of families visited in their homes across Kigali sectors",
          targetAudience: "Confined youths, heartbroken parents, and families suffering in silence",
          iconName: "DoorOpen",
        },
        {
          id: "church-outreach",
          title: "Outreach in Churches",
          tagline: "Mobilizing congregations & faith communities to embrace recovery without stigma",
          description: "Too often, youth struggling with chemical dependency feel judged or rejected in religious spaces. STS partners directly with pastors, priests, youth leaders, and congregations across Rwanda to preach radical grace, train church counselors, and turn church sanctuaries into frontline recovery refuges.",
          keyActivities: [
            "Sunday pulpit testimonies and youth service presentations on the realities of addiction",
            "Training workshops for pastors, elders, and church leaders on trauma-informed support",
            "Launching church-based recovery fellowship cells and peer prayer accountability circles",
            "Hosting joint community youth rallies and faith-based anti-drug campaigns"
          ],
          impactMetric: "Partnering with faith congregations across denominations in Rwanda",
          targetAudience: "Congregations, pastors, youth choirs, and faith-based community leaders",
          iconName: "Church",
        },
        {
          id: "school-outreach",
          title: "School Outreach",
          tagline: "Honest prevention dialogues in secondary schools & universities",
          description: "We visit secondary schools, TVET institutions, and university campuses across Kigali and Rwandan districts. Instead of lecturing from textbooks, Emmanuel and Innocent speak with radical transparency about how addiction starts, how peer pressure deceives, and how to protect oneself.",
          keyActivities: [
            "Interactive student assemblies addressing cannabis, synthetic drugs, and alcohol",
            "Confidential Q&A dropboxes allowing students to ask anonymous questions",
            "Teacher & school administration briefings on identifying early behavioral warning signs",
            "Formation of on-campus 'Youth Against Addiction' peer accountability clubs"
          ],
          impactMetric: "Over 40+ schools visited across Kigali, Gasabo, Nyarugenge, and Kicukiro",
          targetAudience: "Secondary & university students aged 13–25",
          iconName: "GraduationCap",
        },
        {
          id: "family-guidance",
          title: "Family Guidance & Healing",
          tagline: "Equipping parents and relatives to support without stigma",
          description: "When a child falls into addiction, the whole home is wounded. STS provides private counseling for parents, brothers, and sisters, teaching them how to break toxic enabling patterns while maintaining unconditional love.",
          keyActivities: [
            "Private family mediation sessions in a secure, stigma-free environment",
            "Workshops on compassionate boundaries vs. harmful enabling",
            "Parent support groups sharing practical coping and prayer strategies",
            "Home follow-ups to maintain safety and mutual understanding"
          ],
          impactMetric: "Dozens of families restored and unified in the healing journey",
          targetAudience: "Parents, guardians, and extended family members",
          iconName: "Home",
        },
        {
          id: "peer-support",
          title: "Peer Support & Mentorship",
          tagline: "Weekly safe circles and daily brotherhood for the recovery walk",
          description: "Addiction thrives in loneliness. Our weekly peer circles in Kigali bring together recovering youth to share real struggles, celebrate milestones, and lean on mentors who have walked the exact same path.",
          keyActivities: [
            "Weekly in-person safe-space sharing circles in Kigali",
            "One-on-one recovery sponsorship with Manishimwe and Bugingo",
            "24/7 peer crisis check-ins via direct calls and WhatsApp brotherhood",
            "Recreational healthy social gatherings (sports, faith fellowships, hiking)"
          ],
          impactMetric: "Weekly recurring circles creating lifelong clean friendships",
          targetAudience: "Youth actively working through sobriety",
          iconName: "Users",
        },
        {
          id: "crisis-aid",
          title: "Professional & Crisis Aid",
          tagline: "Emergency intervention and trusted medical detoxification bridges",
          description: "Severe chemical dependency requires medically supervised detoxification. STS does not replace medical doctors; we act as an immediate, compassionate bridge connecting families to Rwandan healthcare institutions.",
          keyActivities: [
            "Emergency accompaniment to Ndera Neuropsychiatric Hospital (Caraes Ndera) and CHUK",
            "Referrals to licensed psychiatrists, clinical psychologists, and addiction specialists",
            "Immediate crisis de-escalation for acute intoxication or suicidal ideation",
            "Post-discharge recovery planning and structured follow-up care"
          ],
          impactMetric: "Rapid response assistance available 7 days a week",
          targetAudience: "Individuals in acute withdrawal, physical danger, or mental crisis",
          iconName: "HeartPulse",
        },
        {
          id: "reintegration-service",
          title: "Reintegration Through Service",
          tagline: "Rebuilding purpose by reaching back to serve the community",
          description: "The core philosophy of 'Saved to Serve' is that lasting sobriety requires giving back. Once individuals achieve stability, we engage them in community projects, skill building, and mentoring the next newcomer.",
          keyActivities: [
            "Community Umuganda participation and public neighborhood cleanups",
            "Vocational skill pairings (carpentry, IT, crafts, agriculture, mechanics)",
            "Training recovered youth to become outreach advocates and peer leaders",
            "Restoring broken social ties through visible acts of humility and service"
          ],
          impactMetric: "Dozens of young men and women actively serving in Kigali neighborhoods",
          targetAudience: "Stable alumni and recovering youth ready to rebuild their life purpose",
          iconName: "Sparkles",
        },
      ],
      needHelpNotice: "If you or an institution would like to invite STS or seek personalized program support, reach out immediately.",
      contactCta: "Connect With Our Team",
    },
    contact: {
      badge: "Safe Harbor",
      title: "Confidential Message & Help Portal",
      subtitle: "You can speak freely here. No judgment, no shame, and no disclosure of your identity without your explicit consent.",
      privacyBannerTitle: "Absolute Privacy Guaranteed · Anonymity & Pseudonyms Welcomed",
      privacyBannerText: "We recognize that social stigma around addiction in Rwanda can be terrifying. You do NOT have to provide your real name. You are welcome to use a pseudonym (fake name) or simply check 'Remain Anonymous'. Your safety, dignity, and recovery come first.",
      emergencyBannerTitle: "Immediate Medical Emergency / Detoxification Notice",
      emergencyBannerText: "If you or your loved one is suffering from severe physical tremors, hallucinations, acute alcohol or substance withdrawal, or immediate medical peril: SAVED TO SERVE acts as an instant bridge. Please contact our urgent line or head immediately to specialized medical care.",
      hospitalList: [
        "Ndera Neuropsychiatric Teaching Hospital (Caraes Ndera) · Kigali",
        "University Teaching Hospital of Kigali (CHUK)",
        "King Faisal Hospital Rwanda",
        "Your nearest District Hospital emergency unit",
      ],
      form: {
        nameLabel: "Your Name (or Pseudonym / Code Name)",
        namePlaceholder: "e.g., Keza, Mugisha, or Anonymous",
        anonymousOption: "I prefer to remain completely anonymous",
        contactMethodLabel: "How would you prefer us to reach you?",
        contactMethodPlaceholder: "Select preferred channel",
        phoneOrEmail: "Phone Number (WhatsApp) or Email",
        topicLabel: "What best describes your situation?",
        topicOptions: [
          { value: "personal_help", label: "I am personally struggling with addiction and need help" },
          { value: "parent_family", label: "I am a parent/relative worried about a family member" },
          { value: "medical_detox", label: "Immediate guidance needed for medical detox / hospital care" },
          { value: "school_visit", label: "Request an STS outreach visit to our school / church / community" },
          { value: "volunteer_service", label: "I want to support, mentor, or volunteer with STS" },
          { value: "other", label: "Other inquiry or confidential question" },
        ],
        messageLabel: "Tell us a little about what you are going through",
        messagePlaceholder: "Take your time. Share whatever you feel comfortable sharing. We are listening.",
        submitBtn: "Send Confidential Message",
        submitting: "Submitting securely...",
        successTitle: "Your message has been safely received.",
        successMsg: "Thank you for taking this brave step. One of our co-founders or compassionate mentors will reach back out to you promptly through your preferred method with deep respect.",
        sendAnother: "Send another message",
      },
      directReach: {
        title: "Direct Channels & Kigali Presence",
        locationTitle: "Kigali Gathering Center",
        locationDesc: "Gasabo District, Kigali, Rwanda (Safe meeting spaces arranged confidentially upon request)",
        phoneTitle: "Direct WhatsApp & Crisis Lines",
        phoneDesc: "+250 734 300 113 · +250 724 359 185 · +250 781 993 342",
        emailTitle: "Co-Founders Direct Email",
        emailDesc: "manishimweemmanuel57@gmail.com · buginnocent12@gmail.com",
        hoursTitle: "Response Availability",
        hoursDesc: "Crisis inquiries monitored 24/7; general inquiries responded to within 12 hours.",
      },
    },
    humura: {
      title: "Humura AI",
      subtitle: "Comforting First-Line Listener",
      meaning: "Humura means 'Take comfort / Do not fear' in Kinyarwanda.",
      status: "Compassionate AI · Always Here",
      welcomeMsg: "Hello. I am Humura AI, here on behalf of SAVED TO SERVE. Whether you are battling addiction yourself or heartbroken over someone you love, please know you are in a safe place. How can I support you right now?",
      inputPlaceholder: "Type your thoughts or questions here in peace...",
      sendBtn: "Send",
      disclaimer: "Humura AI offers compassionate guidance and emotional reassurance. For severe medical withdrawal, please visit a hospital or reach out via our Contact page.",
      quickPrompts: [
        "I feel trapped in drugs and don't know where to start.",
        "How can I talk to my parents without them disowning me?",
        "Where can someone get medical detox in Kigali?",
        "Can I speak with Emmanuel or Innocent privately?",
      ],
      crisisHelpBtn: "Emergency & Hospital Guidance",
      contactFormBtn: "Open Private Contact Form",
    },
    dailyVerse: {
      title: "Verse of Grace & Second Chances",
      subtitle: "Words that anchored Emmanuel and Innocent in their darkest seasons.",
      verses: [
        {
          text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!",
          reference: "2 Corinthians 5:17",
          theme: "Total Renewal",
        },
        {
          text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
          reference: "Jeremiah 29:11",
          theme: "Unshakable Hope",
        },
        {
          text: "Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart.",
          reference: "Matthew 11:28-29",
          theme: "Rest for the Heavy Heart",
        },
        {
          text: "I will restore to you the years that the swarming locust has eaten... You shall eat in plenty and be satisfied, and praise the name of the Lord.",
          reference: "Joel 2:25-26",
          theme: "Restoration of Lost Years",
        },
      ],
      nextVerseBtn: "Read Another Reflection",
    },
    footer: {
      aboutText: "SAVED TO SERVE is a youth-led anti-drug movement based in Kigali, Rwanda. Founded on radical honesty, personal testimony, and faith, we walk beside youth and families to prove that a person's past never decides their future.",
      quickLinks: "Quick Navigation",
      crisisHotlineTitle: "Crisis & Immediate Help",
      crisisHotlineText: "If you or someone you know is in acute danger, do not wait. We will walk with you to medical care.",
      hospitalBridgeTitle: "Rwandan Healthcare Bridge",
      hospitalBridgeText: "Direct coordination with Ndera Neuropsychiatric Teaching Hospital (Caraes Ndera), CHUK, and local district clinics.",
      truthBadge: "100% Authentic · Zero Fake Stories · Kigali, Rwanda",
      allRights: "SAVED TO SERVE (STS). All rights reserved. Kigali, Rwanda.",
    },
  },
  rw: {
    motto: "Ahahise h’umuntu ntihakwiye kugena kazoza ke.",
    tagline: "Umuryango w'urubyiruko ufasha urubyiruko n'imiryango guhangana n'ikibazo cy'ibiyobyabwenge — wubakiye ku kuri kwambaye ubusa, kwizera, n'amahirwe ya kabiri.",
    subLocation: "Saved to Serve · Kigali, Rwanda",
    nav: {
      home: "Ahabanza",
      about: "Abo Turi Bo",
      programs: "Gahunda Zacu",
      testimonies: "Ubuhamya",
      contact: "Twandikire & Ubufasha",
      admin: "Ubuyobozi",
      getHelp: "Bona Ubufasha Nonaha",
      emergency: "Ubutabazi Bwihuse",
    },
    home: {
      heroTitle: "Ahahise h’umuntu ntihakwiye kugena kazoza ke.",
      heroSubtitle: "Umuryango w'urubyiruko ufasha urubyiruko n'imiryango guhangana n'ikibazo cy'ibiyobyabwenge — wubakiye ku kuri kwambaye ubusa, kwizera, n'amahirwe ya kabiri.",
      getHelpBtn: "Bona Ubufasha Nonaha",
      ourProgramsBtn: "Gahunda Zacu",
      marqueeText: "Ahahise h’umuntu ntihakwiye kugena kazoza ke.",
      foundersIntroPre: "Ijambo ry'abatangije umuryango",
      foundersIntroTitle: "Twarakijijwe ububata bw'ibiyobyabwenge, ubu tubereyeho gukorera abandi.",
      foundersIntroP1: "Turi Manishimwe Emmanuel na Bugingo Innocent. Buri wese muri twe yamaze imyaka irenga icumi yaraheze mu bubata bw'ibiyobyabwenge, kandi buri wese yatakaje ibintu bitazigera bigaruka byose. Twongeye kwiyubaka gahoro gahoro — binyuze mu kwizera, kwiga, no gufashwa n'abantu banze kudutererana. SAVED TO SERVE ni uburyo dusangiza ayo mahirwe abandi.",
      foundersIntroP2: "Hano ntabwo uzahasanga imibare y'amahimbano, ubuhamya bwacuzwe, cyangwa amafoto y'abanyamahanga bishushanya gukira. Ahubwo uzasanga ukuri nyako, n'intambwe ifatika yo gutera.",
      foundersIntroBtn: "Soma inkuru yacu",
      valuesTitle: "Indangagaciro zacu ndakuka ndwi",
      valuesSubtitle: "Amahame abayobozi bacu bagenderaho buri munsi kugira ngo uyu murimo ukomeze kuba uw'ukuri no guhindura umuryango nyarwanda.",
      values: [
        { title: "Ukuri", desc: "Kuba inyangamugayo ku bugoye bwo gukira, no ku mbaraga nke za muntu." },
        { title: "Impuhwe", desc: "Kubaha no gukunda byimazeyo abakomeretse. Nta gushyira amakosa ku muntu." },
        { title: "Kuryozwa Inshingano", desc: "Gufata mu ntoki gukira kwawe n'amahitamo ugira utitwaje abandi." },
        { title: "Ibyiringiro", desc: "Kwizera gushikamye ko impinduka z'iteka zishoboka rwose." },
        { title: "Gusubizwa mu Buzima", desc: "Kwisuganya no kubaka ibyasenyutse mu buzima bikavamo intego nshya." },
        { title: "Umurimo", desc: "Numara gukomera, hindukira ufashe umuntu ukurikiyeho." },
        { title: "Umuryango", desc: "Ubushuti buzira amakemwa, burinda kandi bukazamura umuntu." },
      ],
      ctaTitle: "Ntabwo ukwiye guhangana n'ibi wenyine.",
      ctaSubtitle: "Waba ukeneye ikiganiro cy'ibanga, kuyoborwa ku bitaro byihuse, cyangwa itsinda ry'abakwumva i Kigali, twiteguye kugufasha.",
      ctaBtn: "Bona Ubufasha Nonaha",
    },
    about: {
      badge: "Abatangije Umuryango & Intego",
      title: "Twaravutse mu Mwijima, Ubu Twihebeye Gukorera Abandi",
      subtitle: "Ntabwo turi impuguke zivugira ibyo zitazi. Turi abasore babiri b'i Kigali bamaze buri wese imyaka irenga 10 mu manga y'ibiyobyabwenge mbere yo kubona ubuzima bushya.",
      foundersTitle: "Inzira Ebyiri, Guhamagarwa Kumwe",
      foundersSubtitle: "Soma inkuru nyakuri z'ubuzima bwa Manishimwe Emmanuel na Bugingo Innocent.",
      founders: [
        {
          name: "Manishimwe Emmanuel",
          role: "Co-Founder",
          yearsInAddiction: "Imyaka irenga 10 mu bubata bw'ibiyobyabwenge",
          quote: "Natekerezaga ko ubusore bwanjye burangiye burundu. Ariko ubuntu bw'Imana bwakuye ipfunwe ryanjye rikomeye burihinduramo umurimo w'agaciro mu buzima bwanjye.",
          storyParagraphs: [
            "Mu gihe kirenga imyaka icumi i Kigali, ubuzima bwanjye bwayoborwaga n'ibiyobyabwenge. Nabonye ubushuti busenyuka, amashuri ahagarara, n'icyizere cy'umuryango kiyoyoka burundu. Icyaha cy'ububata kiraremerera; cyakubwiraga buri gitondo ko udakwiye ejo heza.",
            "Gukira kwanjye ntikwatangiye mu buryo bw'igitangaza bwihuse, ahubwo byatangiye ubwo abajyanama bizerwa bandebaga mu maso nta guca urubanza bakambwira bati: 'Emmanuel, ahahise hawe ntihakugenza.' Gahoro gahoro, binyuze mu kwivuza neza, isengesho rya buri munsi, no kugaragaza ukuri, iminyururu yaracitse.",
            "Uyu munsi, nk'Umwe mu Batangije STS (Co-Founder), nsohoka mu mihanda no mu ngo z'abaturage ku nzu n'inzu i Kigali. Mbwira urubyiruko nta kurunda amagambo: ibiyobyabwenge bizatwara ibyo ukunda byose, ariko ushobora gusohoka muri uwo muriro uri muzima."
          ],
          currentFocus: "Co-Founder · Ubukangurambaga bwo ku muhanda, gusura imiryango ku nzu n'inzu, no gukiza ubuzima.",
        },
        {
          name: "Bugingo Innocent",
          role: "Founder of SAVED TO SERVE",
          yearsInAddiction: "Imyaka 11 mu buretwa bw'ibiyobyabwenge",
          quote: "Gushenjagurika ntabwo ari iherezo ryawe. Ahubwo ni aho ukuri gutangirira.",
          storyParagraphs: [
            "Imyaka cumi n'umwe yanyigishije ukuntu kwiheba kumira umuntu vuba. Mu muryango nyarwanda, ipfunwe rikunda gutuma abasore n'imiryango yabo bikingirana mu mwijima. Ababyeyi barira mu ibanga; urubyiruko rukumva rwaraciwe.",
            "Igihe nari ngeze ku munsi wa nyuma w'akaga, nahatiwe kureka ubwibone nkemera ko ntashobora kwikiza njyenyine. Binyuze mu kwivuza no gusukura umubiri (detox), gufashwa n'umuryango, no kwizera gushikamye, nahawe amahirwe mashya. Gusana icyizere n'abo nakomerekeje byari biruhije, ariko byari ukuri.",
            "Muri SAVED TO SERVE, nk'Umushinga w'Umuryango (Founder of SAVED TO SERVE), nzirikana cyane ubutumwa bwo ku muhanda no ku nzu n'inzu. Iyo umubyeyi ampamagaye arira nijoro, mba nsobanukiwe agahinda ke n'umubabaro w'umwana we. Hahora hari inzira y'ejo heza."
          ],
          currentFocus: "Founder of SAVED TO SERVE · Ubukangurambaga bwo ku muhanda, gufasha imiryango ku nzu n'inzu, no kunga ubumwe.",
        },
      ],
      promiseTitle: "Isezerano Ryacu ry'Ukuri Kwambaye Ubusa",
      promiseP1: "Muri SAVED TO SERVE, ubunyangamugayo n'umwimerere nibyo rufatiro rwacu. Twamaganiye kure ibyo gukabya imibare cyangwa gukoresha abantu bababaye mu bucuruzi n'itangazamakuru.",
      promiseP2: "Gukira ibiyobyabwenge ntabwo ari ibyo kwamamaza; ni urugamba rukomeye rw'ubugingo n'agaciro ka muntu.",
      promiseItems: [
        { title: "Nta Mibare y'Amahimbano", desc: "Ntituzigera duhimbahimba imibare y'abakize cyangwa ngo twizeze gukira mu munota umwe." },
        { title: "Nta Buhamya Bwahimbwe", desc: "Buri buhamya butanzwe butangwa ku bushake, ku bwumvikane busesuye, buhagarariye umuntu nyakuri." },
        { title: "Nta Mafoto y'Amahimbano", desc: "Twirinda gukoresha amafoto y'abantu b'abanyamahanga bishushanya ko bakize ibiyobyabwenge mu Rwanda." },
        { title: "Ibanga Rikomeye & Nta Pfunwe", desc: "Umwirondoro wawe, aho uturuka, n'ibyo utubwira birindwa mu bupfura ntakuka." },
      ],
      verifiedTag: "Inyandiko n'ubufasha byemejwe bizajya byongerwaho hano binyuze mu isuzuma rishingiye ku nshingano no ku bwumvikane buhagije.",
      milestoneTitle: "Urugero rw'Ibyo Tumaze Gukora i Kigali",
    },
    programs: {
      badge: "Ibyo Dukora Buri Munsi",
      title: "Gahunda Zacu & Inkingi z'Ubukangurambaga",
      subtitle: "Gahunda ihamye igera ku rubyiruko aho ruri — kuva mu muhanda no ku nzu n'inzu, mu nsengero, mu mashuri, kugeza mu bitaro no mu bumwe bw'abiyemeje gukira.",
      items: [
        {
          id: "street-outreach",
          title: "Ibikorwa byo mu Muhanda (Street Outreach)",
          tagline: "Gusanga urubyiruko aho ruri mu muhanda, mu masanteri no mu tuyira tw'i Kigali",
          description: "Emmanuel na Innocent bajya mu tuyira no mu mfuruka z'imihanda aho urubyiruko ruhurira mu bwigunge bw'ibiyobyabwenge. Nta guca urubanza, bababwira inkuru y'imyaka 10+ bamaze mu mwijima, bakabatega amatwi kandi bakabafasha kubona inzira yo gukira.",
          keyActivities: [
            "Kugenda mu mirenge no mu muhanda ijoro n'amanywa gusura urubyiruko ruri mu kaga",
            "Kuganira n'urubyiruko nta gitsure cyangwa ipfunwe, babereka ko gukira bishoboka",
            "Guhita bafasha abifuza kujya mu bitaro gusukura umubiri (detox) byihuse",
            "Gusangira ifunguro, amazi meza, no gutanga nimero z'ubutabazi za STS"
          ],
          impactMetric: "Ibikorwa bya buri cyumweru bihuza n'urubyiruko rwo mu muhanda rutagerwaho",
          targetAudience: "Urubyiruko ruri mu muhanda n'abugarijwe n'ibiyobyabwenge",
          iconName: "Footprints",
        },
        {
          id: "door-to-door-outreach",
          title: "Gusura Ingo ku Nzu n'Inzu (Door-to-Door Outreach)",
          tagline: "Gusanga imiryango mu ngo mu ibanga no kubazanamo ibyiringiro bishya",
          description: "Mu ngo nyinshi mu Rwanda, ibiyobyabwenge bihishwa mu ngo kubera ipfunwe n'ubwoba bw'uko abaturanyi babimenya. Binyuze mu gusura inzu ku yindi, abashinze STS bakomanga mu kinyabupfura, bakicara mu nzu bakaganira n'ababyeyi bihebye ndetse n'urubyiruko rwihebye mu byumba byabo.",
          keyActivities: [
            "Gukuraho ipfunwe binyuze mu gusura ingo mu kinyabupfura n'ibanga ryuzuye",
            "Kuganira n'ababyeyi n'abavandimwe barihebye batazi icyo gukora",
            "Kuganiriza umusore cyangwa inkumi yihebye yihereranye ikibazo mu nzu",
            "Gushyiraho gahunda y'urugo yo gukira no kubasura kenshi kubakurikiranira hafi"
          ],
          impactMetric: "Amagana y'ingo amaze gusurwa mu mirenge itandukanye y'i Kigali",
          targetAudience: "Imiryango ifite abana bafite ibibazo n'urubyiruko rwihereranye ibibazo",
          iconName: "DoorOpen",
        },
        {
          id: "church-outreach",
          title: "Ibikorwa mu Nsengero (Outreach in Churches)",
          tagline: "Guhwitura amatorero n'amadini gufasha no kwakira abari mu kaga nta guca urubanza",
          description: "Kenshi urubyiruko ruri mu biyobyabwenge rwumva runenwe cyangwa rucirwa urubanza mu nsengero. STS ifatanya n'abashumba, abapadiri, n'abayobozi b'urubyiruko mu matorero atandukanye mu Rwanda kugira ngo bigishe urukundo ruzira uburyarya, basobanukirwe uburwayi bw'ibiyobyabwenge, kandi amatorero ahinduke ubuhungiro bw'abashaka gukira.",
          keyActivities: [
            "Gutanga ubuhamya ku ruhimbi no mu makoraniro y'urubyiruko ku kuri kw'ibiyobyabwenge",
            "Amahugurwa ku bashumba n'abajyanama b'amatorero ku buryo bwo gufasha ababaswe",
            "Gushinga amatsinda yo gusangira no gusenga mu matorero afasha abari mu rugendo rwo gukira",
            "Gutegura ibiterane by'urubyiruko bihuza amatorero atandukanye mu kurwanya ibiyobyabwenge"
          ],
          impactMetric: "Ubufatanye n'amatorero n'amadini atandukanye mu Rwanda hose",
          targetAudience: "Amakoraniro, abashumba, abayobozi b'urubyiruko mu nsengero",
          iconName: "Church",
        },
        {
          id: "school-outreach",
          title: "Gusura Amashuri",
          tagline: "Ibiganiro bitaziguye byo gukumira mu mashuri yisumbuye na kaminuza",
          description: "Dusanga abanyeshuri mu mashuri yisumbuye, ay'imyuga (TVET), na kaminuza i Kigali no mu ntara. Aho kwigisha ibyo mu bitabo gusa, Emmanuel na Innocent bavuga bafite ubuhamya bw'ukuri ku buryo ibiyobyabwenge bitangira n'uko umuntu abyirinda.",
          keyActivities: [
            "Ibiganiro n'abanyeshuri ku kanyafu, urumogi, ibinini binyuranye na alukolo",
            "Agasanduku k'ibanga ko gutangamo ibibazo nta gutinya",
            "Amahugurwa ku barezi n'abayobozi b'amashuri yo kumenya ibimenyetso bya mbere",
            "Gushinga amatsinda 'Urubyiruko Rurwanya Ibiyobyabwenge' mu bigo"
          ],
          impactMetric: "Amashuri arenga 40 amaze gusurwa muri Gasabo, Nyarugenge na Kicukiro",
          targetAudience: "Abanyeshuri b'imyaka 13–25",
          iconName: "GraduationCap",
        },
        {
          id: "family-guidance",
          title: "Kuyobora n'Uguhuza Imiryango",
          tagline: "Gushoboza ababyeyi n'abavandimwe gufasha nta pfunwe",
          description: "Iyo umwana aguye mu biyobyabwenge, urugo rwose rurakomereka. STS itanga ubujyanama bw'ibanga ku babyeyi n'abavandimwe, ibigisha kwirinda gushyigikira ingeso bazi ko bafasha, ahubwo bagakunda mu kuri.",
          keyActivities: [
            "Ibiganiro by'ibanga mu muryango ahantu hizewe kandi hatekanye",
            "Amahugurwa ku gushyiraho imbibi z'urukundo zitangiza",
            "Amatsinda y'ababyeyi yo gusangira inama no gusenga hamwe",
            "Gusura imiryango mu ngo kugira ngo habeho umutekano n'ubwumvikane"
          ],
          impactMetric: "Imiryango ibarirwa muri za mirongo yongeye kunga ubumwe",
          targetAudience: "Ababyeyi, abarezi n'abavandimwe",
          iconName: "Home",
        },
        {
          id: "peer-support",
          title: "Guterana Inkurunga n'Ubujyanama",
          tagline: "Amatsinda ya buri cyumweru n'ubuvandimwe bwo gukira hamwe",
          description: "Ibiyobyabwenge bibeshwaho no kwigunga. Amatsinda yacu ya buri cyumweru i Kigali ahuza urubyiruko ruri gukira kugira ngo basangire ibigoranye, bishimire intambwe bateye, kandi bashingire ku babibanyemo.",
          keyActivities: [
            "Amatsinda y'ibanga yo kuganira buri cyumweru i Kigali",
            "Umujyanama wihariye ugenderana nawe buri munsi",
            "Guhamagara no kwandikirana kuri WhatsApp amasaha 24/7 mu gihe cy'ibishuko",
            "Ibikorwa by'imikino, gutembera, no gusenga bishingiye ku buzima buzira umuze"
          ],
          impactMetric: "Amatsinda ahoraho yubaka ubushuti butagira amakemwa",
          targetAudience: "Urubyiruko rurimo kunesha ububata",
          iconName: "Users",
        },
        {
          id: "crisis-aid",
          title: "Ubutabazi Bw'inzobere & Bwihuse",
          tagline: "Gutabara byihuse no guhuza n'ibitaro byo gusukura umubiri",
          description: "Ibiyobyabwenge byangije umubiri bikenera ubuvuzi bwo gusukura amaraso n'ubwonko (detox). STS ntabwo isimbura abaganga; tuba iteme ry'impuhwe rihuza umurwayi n'ibitaro by'u Rwanda.",
          keyActivities: [
            "Guherekeza umurwayi mu bitaro bya Caraes Ndera cyangwa CHUK byihuse",
            "Kuhuza abaganga b'inzobere mu mutwe no mu mitekerereze",
            "Gutabara igihe umuntu yarengewe n'ibiyobyabwenge cyangwa ashaka kwiyahura",
            "Gukurikirana umurwayi nyuma yo gusohoka mu bitaro"
          ],
          impactMetric: "Ubutabazi buboneka iminsi 7 mu cyumweru",
          targetAudience: "Abari mu kaga gakomeye, uburwayi bukaze, cyangwa ihungabana",
          iconName: "HeartPulse",
        },
        {
          id: "reintegration-service",
          title: "Kugaruka mu Buzima Binyuze mu Murimo",
          tagline: "Kongera kubona intego yo kubaho ufatanya n'abandi",
          description: "Ihame nyamukuru rya 'Saved to Serve' ni uko gukira bishingira ku gufasha abandi. Iyo umuntu amaze gutuza, tumwinjiza mu mishinga ifasha rubanda no gufasha abakigera mu rugendo.",
          keyActivities: [
            "Kwitabira Umuganda rusange n'ibikorwa byo gutunganya imirenge",
            "Guhuza n'amahugurwa y'imyuga (ububaji, ikoranabuhanga, ubuhinzi, ubukanishi)",
            "Gutoza abakize kuba abavugizi n'abayobozi b'urubyiruko",
            "Gusana imibanire mu baturanyi binyuze mu bikorwa by'urukundo"
          ],
          impactMetric: "Urubyiruko rwinshi ruri gufasha mu mirenge y'i Kigali",
          targetAudience: "Abakize biteguye kwiyubakamo intego nshya mu buzima",
          iconName: "Sparkles",
        },
      ],
      needHelpNotice: "Niba wowe cyangwa ikigo cyanyu mwifuza gutumira STS cyangwa gushaka ubufasha, twandikire ubu.",
      contactCta: "Twandikire Nonaha",
    },
    contact: {
      badge: "Ubwihisho Butekanye",
      title: "Ubutumwa bw'Ibanga & Kwaka Ubufasha",
      subtitle: "Ushobora kuvugira hano wisanzuye. Nta guca urubanza, nta pfunwe, kandi nta kugaragaza umwirondoro wawe utabihereye uburenganzira.",
      privacyBannerTitle: "Ibanga Ryuzuye Rirahari · Ushobora Kudakoresha Amazina Yawe Nyakuri",
      privacyBannerText: "Tuzi neza ko ipfunwe ry'ibiyobyabwenge mu muryango nyarwanda rishobora gutera ubwoba. Ntabwo utegetswe kwandika amazina yawe nyakuri. Ushobora gukoresha izina ry'irimbaza (pseudonym) cyangwa ugakanda ahanditse 'Kuguma mu ibanga'. Umutekano wawe n'ubuzima bwawe niyo ntego ya mbere.",
      emergencyBannerTitle: "Icyitonderwa cy'Ubutabazi Bwihuse / Gusukura Umubiri (Detox)",
      emergencyBannerText: "Niba wowe cyangwa uwo ukunda afite ibimenyetso bikomeye byo gutitira, guhahamuka, cyangwa kuremba kubera kureka ibiyobyabwenge bidafashijwe n'abaganga: SAVED TO SERVE ikora nk'iteme ryihuse. Nyamuneka hamagara umurongo wacu wihuse cyangwa wihutire ku bitaro bikwegereye.",
      hospitalList: [
        "Ibitaro bya Caraes Ndera (Ndera Neuropsychiatric Teaching Hospital) · Kigali",
        "Ibitaro Bikuru bya Kaminuza bya Kigali (CHUK)",
        "Ibitaro byitiriwe Umwami Faisal (King Faisal Hospital Rwanda)",
        "Ishami ry'ubutabazi bwihuse ku bitaro by'Akarere bikwegereye",
      ],
      form: {
        nameLabel: "Amazina yawe (cyangwa Izina ry'irimbaza / Pseudonym)",
        namePlaceholder: "Urugero: Keza, Mugisha, cyangwa Nshuti",
        anonymousOption: "Ndifuza kuguma mu ibanga 100% nta zina",
        contactMethodLabel: "Ni ubuhe buryo wifuza ko tukugeraho?",
        contactMethodPlaceholder: "Hitamo uburyo bwo kuvugana",
        phoneOrEmail: "Nimero ya Telefone (WhatsApp) cyangwa Imeli",
        topicLabel: "Ni iyihe ngingo ifitanye isano n'ikibazo cyawe?",
        topicOptions: [
          { value: "personal_help", label: "Ndi mu bubata bw'ibiyobyabwenge nkeneye ubufasha" },
          { value: "parent_family", label: "Ndi umubyeyi/umuvandimwe uhangayikishijwe n'uwo mu muryango" },
          { value: "medical_detox", label: "Nkeneye kuyoborwa ku bitaro byo gusukura umubiri (detox)" },
          { value: "school_visit", label: "Gusaba ko STS isura ikigo cyacu cy'amashuri / idini / umuryango" },
          { value: "volunteer_service", label: "Ndifuza gufatanya na STS nk'umukorerabushake" },
          { value: "other", label: "Ikindi kibazo cyangwa igitekerezo cy'ibanga" },
        ],
        messageLabel: "Tubwire mu magambo make ibyo urimo gucamo",
        messagePlaceholder: "Tegereza utuze, wandike uko wumva umeze. Turi hano ngo tukwumve nta guhuzagurika.",
        submitBtn: "Ohereza Ubutumwa mu Ibanga",
        submitting: "Birimo koherezwa mu mutekano...",
        successTitle: "Ubutumwa bwawe bwakiriwe neza mu mutekano.",
        successMsg: "Urakoze ku butwari bwo gutera iyi ntambwe. Umwe mu batangije umuryango cyangwa abajyanama bacu azakuvugisha vuba ku buryo wahisemo mu cyubahiro cyinshi.",
        sendAnother: "Ohereza ubundi butumwa",
      },
      directReach: {
        title: "Aho Kudusanga & Uburyo bwo Guhamagara",
        locationTitle: "Ibiro n'Aho Duhurira i Kigali",
        locationDesc: "Akarere ka Gasabo, Kigali, Rwanda (Ibiganiro by'ibanga bitegurwa ku bwumvikane)",
        phoneTitle: "WhatsApp & Imirongo y'Ubutabazi Bwihuse",
        phoneDesc: "+250 734 300 113 · +250 724 359 185 · +250 781 993 342",
        emailTitle: "Imeli y'Abatangije Umuryango",
        emailDesc: "manishimweemmanuel57@gmail.com · buginnocent12@gmail.com",
        hoursTitle: "Amasaha yo Gusubiza",
        hoursDesc: "Ubutabazi bwihuse bukurikiranwa amasaha 24/7; ubutumwa busanzwe busubizwa mu masaha 12.",
      },
    },
    humura: {
      title: "Humura AI",
      subtitle: "Umutabazi Wumva Abantu Nta Guhuzagurika",
      meaning: "Ijambo 'Humura' risobanura 'Kora umutima mu nda / Ntugire ubwoba' mu Kinyarwanda.",
      status: "Ubuhanga bw'Imbaga bufite Impuhwe · Buhoraho",
      welcomeMsg: "Muraho. Nitwa Humura AI, nkaba nkorera SAVED TO SERVE. Waba uhanganye n'ibiyobyabwenge wowe ubwawe cyangwa uhangayikishijwe n'uwo ukunda, menya ko hano utekanye. Nabafasha nte uyu munsi?",
      inputPlaceholder: "Andika ibitekerezo byawe mu mutuzo hano...",
      sendBtn: "Ohereza",
      disclaimer: "Humura AI itanga inama z'impuhwe n'ihumure. Ku bibazo bikaze byo kurwara kubera kureka ibiyobyabwenge, ihutire ku bitaro cyangwa unyure kuri paji yacu ya Twandikire.",
      quickPrompts: [
        "Numva nafunzwe n'ibiyobyabwenge, ntabwo nzi aho nazahera.",
        "Nabwira ababyeyi banjye nte ibyo ndimo ntatinya ko banyirukana?",
        "Ni he umuntu yakwisukuriramo umubiri (detox) mu Rwanda?",
        "Nshobora kuvugana na Emmanuel cyangwa Innocent mu ibanga?",
      ],
      crisisHelpBtn: "Ubutabazi Bwihuse & Ibitaro",
      contactFormBtn: "Fungura Urupapuro rw'Ibanga",
    },
    dailyVerse: {
      title: "Umurongo w'Ubuntu n'Amahirwe Mashya",
      subtitle: "Amagambo yashoboje Emmanuel na Innocent guhagarara bemye mu bihe by'umwijima.",
      verses: [
        {
          text: "Noneho rero, umuntu wese iyo ari muri Kristo aba abaye icyaremwe gishya: ibya kera biba bishize, dore byose biba bihindutse bishya!",
          reference: "2 Abakorinto 5:17",
          theme: "Guhinduka Bushya",
        },
        {
          text: "Erega nzi ibyo ntekereza kubagirira, ni ko Uwiteka avuga, ni iby'amahoro si ibibi, kugira ngo mbareme umutima w'ibyo muzabona hanyuma.",
          reference: "Yeremiya 29:11",
          theme: "Ibyiringiro Bishikamye",
        },
        {
          text: "Muze aho ndi mwese abarushye n'abaremerewe, nanjye nzabaruhura. Mwikorere umugogo wanjye mubanze munyigireho, kuko ndi umugwaneza kandi woroheje mu mutima.",
          reference: "Matayo 11:28-29",
          theme: "Uburuhukiro bw'Abaremerewe",
        },
        {
          text: "Nzabashumbusha imyaka inzige zaririye... Muzarya muhage, mushime izina ry'Uwiteka Imana yanyu yabagiriye ibitangaza.",
          reference: "Yoweli 2:25-26",
          theme: "Gusubizwa Imyaka Yapfuye Ubusa",
        },
      ],
      nextVerseBtn: "Soma Undi Murongo w'Umunsi",
    },
    footer: {
      aboutText: "SAVED TO SERVE ni umuryango w'urubyiruko ufite icyicaro i Kigali mu Rwanda, urwanya ibiyobyabwenge. Wubakiye ku kuri kwambaye ubusa, ubuhamya nyakuri, no kwizera, tugendana n'urubyiruko n'imiryango kugaragaza ko ahahise h'umuntu hatagomba kugena kazoza ke.",
      quickLinks: "Ibyerekezo Byihuse",
      crisisHotlineTitle: "Ubutabazi Bwihuse",
      crisisHotlineText: "Niba wowe cyangwa uwo uzi ari mu kaga gakomeye, ntutegereze. Turahari ngo tuguherekeze ku bitaro.",
      hospitalBridgeTitle: "Icyambu Cy'ubuvuzi mu Rwanda",
      hospitalBridgeText: "Gukorana bya hafi n'Ibitaro bya Caraes Ndera, CHUK, n'amavuriro y'uturere mu Rwanda hose.",
      truthBadge: "100% Ukuri Kwambaye Ubusa · Nta Mahimbano · Kigali, Rwanda",
      allRights: "SAVED TO SERVE (STS). Uburenganzira bwose buraboshywe. Kigali, Rwanda.",
    },
  },
  fr: {
    motto: "Le passé d'une personne ne doit pas décider de son avenir.",
    tagline: "Un mouvement mené par des jeunes aidant les jeunes et les familles à lutter contre le fléau de la toxicomanie — fondé sur la vérité radicale, la foi et les secondes chances.",
    subLocation: "Saved to Serve · Kigali, Rwanda",
    nav: {
      home: "Accueil",
      about: "À Propos",
      programs: "Nos Programmes",
      testimonies: "Témoignages",
      contact: "Contact & Aide",
      admin: "Administration",
      getHelp: "Obtenir de l'Aide",
      emergency: "Ligne d'Urgence",
    },
    home: {
      heroTitle: "Le passé d'une personne ne doit pas décider de son avenir.",
      heroSubtitle: "Un mouvement mené par des jeunes aidant les jeunes et les familles à lutter contre le fléau de la toxicomanie — fondé sur la vérité radicale, la foi et les secondes chances.",
      getHelpBtn: "Obtenir de l'Aide",
      ourProgramsBtn: "Nos Programmes",
      marqueeText: "Le passé d'une personne ne doit pas décider de son avenir.",
      foundersIntroPre: "Un mot des cofondateurs",
      foundersIntroTitle: "Nous avons été sauvés de l'addiction, alors nous vivons pour servir.",
      foundersIntroP1: "Nous sommes Manishimwe Emmanuel et Bugingo Innocent. Chacun de nous a passé plus de dix ans enfermé dans la toxicomanie, et chacun de nous a perdu des choses irremplaçables. Nous nous sommes reconstruits pas à pas — grâce à la foi, à l'apprentissage et à des personnes qui ont refusé de nous abandonner. SAVED TO SERVE est notre manière de transmettre cette même chance.",
      foundersIntroP2: "Vous ne trouverez ici aucun faux chiffre, aucun témoignage monté de toutes pièces et aucune photo d'agence feignant la guérison. Seulement la vérité pure, et une vraie étape à franchir.",
      foundersIntroBtn: "Lire notre histoire",
      valuesTitle: "Nos sept valeurs fondamentales",
      valuesSubtitle: "Les principes que nos leaders appliquent au quotidien pour garder cette mission intègre et ancrée dans le changement communautaire.",
      values: [
        { title: "Vérité", desc: "Honnêteté absolue sur la rudesse de la guérison et les limites humaines." },
        { title: "Compassion", desc: "Profond respect et amour pour les âmes brisées. Jamais de reproches." },
        { title: "Responsabilité", desc: "Prendre pleinement en main sa propre guérison et ses choix." },
        { title: "Espérance", desc: "La ferme conviction qu'un changement permanent est totalement possible." },
        { title: "Restauration", desc: "Reconstruire les débris d'une vie brisée pour en faire un nouveau destin." },
        { title: "Service", desc: "Une fois stable, tendre la main pour secourir la personne suivante." },
        { title: "Communauté", desc: "Des amitiés saines et protectrices qui élèvent vers le haut." },
      ],
      ctaTitle: "Vous n'avez pas à affronter cela tout(e) seul(e).",
      ctaSubtitle: "Que vous ayez besoin d'une écoute confidentielle, d'une orientation hospitalière urgente ou d'un soutien fraternel à Kigali, nous sommes là.",
      ctaBtn: "Obtenir de l'Aide",
    },
    about: {
      badge: "Les Cofondateurs & Le Mandat",
      title: "Nés des Ténèbres, Dévoués à Servir",
      subtitle: "Nous ne sommes pas de lointains théoriciens. Nous sommes deux hommes de Kigali ayant chacun traversé plus d'une décennie dans les abîmes de la dépendance avant de retrouver la vie.",
      foundersTitle: "Deux Parcours, Un Unique Appel",
      foundersSubtitle: "Découvrez les témoignages sans filtre de Manishimwe Emmanuel et Bugingo Innocent.",
      founders: [
        {
          name: "Manishimwe Emmanuel",
          role: "Cofondateur",
          yearsInAddiction: "Plus de 10 ans dans l'addiction aux drogues",
          quote: "Je croyais ma jeunesse irrémédiablement gâchée. Mais la grâce a pris ma honte la plus profonde pour en faire la mission suprême de ma vie.",
          storyParagraphs: [
            "Pendant plus d'une décennie à Kigali, ma vie a été dictée par les substances. J'ai vu mes amitiés s'écrouler, mes études s'interrompre et la confiance de ma famille disparaître. La culpabilité de l'addiction est écrasante ; elle vous murmure chaque matin que vous ne méritez pas un avenir pur.",
            "Mon rétablissement n'a pas commencé par une formule magique facile, mais lorsqu'un groupe de mentors dévoués m'a regardé droit dans les yeux, sans jugement, pour me dire : 'Emmanuel, ton passé ne te possède pas.' Peu à peu, avec une discipline médicale, la prière quotidienne et une transparence totale, les chaînes se sont brisées.",
            "Aujourd'hui, en tant que Cofondateur de STS, je vais directement dans les rues, les ruelles et de porte-à-porte dans les quartiers de Kigali. Je parle aux jeunes sans artifices : la drogue prendra tout ce que vous aimez, mais vous pouvez sortir vivant de ce feu."
          ],
          currentFocus: "Cofondateur · Maraudes de rue, visites porte-à-porte et accompagnement des jeunes.",
        },
        {
          name: "Bugingo Innocent",
          role: "Fondateur de SAVED TO SERVE",
          yearsInAddiction: "11 années de dépendance chimique",
          quote: "La brisure n'est pas la fin de votre identité. C'est simplement l'endroit où commence la vérité.",
          storyParagraphs: [
            "Onze ans de dépendance m'ont enseigné avec quelle rapidité l'isolement dévore une personne. Dans la société rwandaise, la honte pousse trop souvent les jeunes et leurs familles à se cacher. Les parents souffrent en silence ; les jeunes se sentent condamnés au rebut.",
            "Lorsque j'ai touché le fond absolu, j'ai dû abandonner ma fierté et accepter que je ne pouvais pas guérir seul. Grâce au sevrage clinique, à la restauration fraternelle et à une foi inébranlable, j'ai reçu une nouvelle page blanche. Reconstruire la confiance de ceux que j'avais blessés fut lent et exigeant, mais bien réel.",
            "Chez SAVED TO SERVE, en tant que Fondateur de SAVED TO SERVE, mon cœur est dédié aux maraudes de rue et aux visites porte-à-porte auprès des familles. Quand un parent pleure en silence, nous frappons à la porte pour écouter sans jugement. Il y a toujours un chemin vers la lumière."
          ],
          currentFocus: "Fondateur de SAVED TO SERVE · Maraudes de rue, médiation familiale porte-à-porte et cercles de pairs.",
        },
      ],
      promiseTitle: "Notre Promesse de Vérité Absolue",
      promiseP1: "Chez SAVED TO SERVE, l'intégrité est notre socle spirituel et opérationnel. Nous refusons catégoriquement d'exagérer notre impact ou d'instrumentaliser des êtres vulnérables à des fins promotionnelles.",
      promiseP2: "La guérison de la toxicomanie n'est pas une campagne publicitaire ; c'est un combat sacré et exigeant pour la dignité humaine.",
      promiseItems: [
        { title: "Aucune Statistique Fabriquée", desc: "Nous n'inventons jamais de taux de réussite gonflés ni de promesses de guérison instantanée." },
        { title: "Aucun Faux Témoignage", desc: "Chaque témoignage est partagé librement, avec un consentement explicite et éclairé." },
        { title: "Aucune Photo d'Agence Trompeuse", desc: "Nous refusons les modèles d'agences internationales prétendant représenter des jeunes rwandais." },
        { title: "Zéro Jugement & Confidentialité Totale", desc: "Votre identité, votre histoire et vos aveux sont gardés avec un respect inviolable." },
      ],
      verifiedTag: "Verified resources will be added here through responsible review and with appropriate consent.",
      milestoneTitle: "Nos Racines et Réalisations à Kigali",
    },
    programs: {
      badge: "Nos Actions Quotidiennes",
      title: "Programmes Fondateurs & Piliers d'Action",
      subtitle: "Une approche structurée et humaine rejoignant les jeunes là où ils se trouvent — des maraudes dans la rue et visites porte-à-porte jusqu'aux églises, écoles et passerelles médicales de désintoxication.",
      items: [
        {
          id: "street-outreach",
          title: "Maraudes & Action dans la Rue (Street Outreach)",
          tagline: "Aller à la rencontre directe des jeunes dans les ruelles et les carrefours de Kigali",
          description: "Emmanuel et Innocent se rendent personnellement au cœur des quartiers et des lieux de rassemblement où les jeunes sont pris au piège de l'errance et de la drogue. Sans jugement ni condamnation, ils témoignent de leurs 10 ans de captivité passée et tendent une main fraternelle vers la guérison.",
          keyActivities: [
            "Maraudes pédestres de jour comme de nuit dans les zones sensibles de Kigali",
            "Écoute active et dialogue direct sans stigmatisation sociale ni intervention répressive",
            "Prise en charge immédiate pour les jeunes demandant une cure de désintoxication",
            "Distribution d'eau potable, repas d'urgence et coordonnées directes de STS"
          ],
          impactMetric: "Présence hebdomadaire régulière sur le terrain auprès des plus vulnérables",
          targetAudience: "Jeunes en situation de rue et personnes isolées dans l'addiction",
          iconName: "Footprints",
        },
        {
          id: "door-to-door-outreach",
          title: "Porte-à-Porte & Visites à Domicile (Door-to-Door Outreach)",
          tagline: "Visites bienveillantes au cœur des foyers pour briser le silence et la honte",
          description: "Dans de nombreuses familles rwandaises, l'addiction est dissimulée derrière les portes closes par honte du regard d'autrui. Grâce au porte-à-porte, nos cofondateurs frappent avec respect aux portes des maisons pour écouter les parents désemparés et rejoindre les jeunes repliés sur eux-mêmes.",
          keyActivities: [
            "Démanteler la honte par des visites à domicile discrètes et strictement confidentielles",
            "Entretiens de soutien au salon avec les parents et les fratries éprouvés",
            "Accompagnement individualisé du jeune enfermé dans sa chambre ou son isolement",
            "Élaboration d'un plan d'action familial et visites régulières de suivi"
          ],
          impactMetric: "Des centaines de foyers visités avec sollicitude à travers Kigali",
          targetAudience: "Familles en souffrance cachée et jeunes isolés à domicile",
          iconName: "DoorOpen",
        },
        {
          id: "church-outreach",
          title: "Sensibilisation dans les Églises (Outreach in Churches)",
          tagline: "Mobiliser les communautés de foi pour accueillir les personnes en souffrance sans jugement",
          description: "Trop souvent, les jeunes en lutte contre la drogue se sentent rejetés ou condamnés au sein des espaces religieux. STS intervient directement auprès des pasteurs, prêtres et responsables de jeunesse pour libérer la parole en chaire et faire des assemblées spirituelles de véritables havres de rétablissement.",
          keyActivities: [
            "Témoignages poignants en chaire lors des cultes et rassemblements dominicaux",
            "Ateliers de formation pour responsables religieux sur l'écoute active des dépendances",
            "Création de cellules de prière et d'entraide fraternelle au sein des églises",
            "Conférences inter-communautaires pour mobiliser la jeunesse chrétienne"
          ],
          impactMetric: "Collaboration active avec de multiples congrégations et paroisses au Rwanda",
          targetAudience: "Fidèles, responsables d'églises, groupes de louange et ministères de jeunesse",
          iconName: "Church",
        },
        {
          id: "school-outreach",
          title: "Sensibilisation en Milieu Scolaire",
          tagline: "Des dialogues honnêtes dans les écoles secondaires et universités",
          description: "Nous intervenons dans les lycées, centres TVET et campus universitaires à Kigali et en province. Loin des cours théoriques froids, Emmanuel et Innocent témoignent avec une sincérité percutante sur la genèse de l'addiction et les pièges de la pression sociale.",
          keyActivities: [
            "Conférences interactives abordant le cannabis, l'alcool et les substances de synthèse",
            "Boîtes aux lettres confidentielles pour poser des questions sans crainte",
            "Ateliers pour le corps enseignant sur le repérage des premiers signaux d'alerte",
            "Création de clubs d'étudiants 'Jeunesse Contre l'Addiction'"
          ],
          impactMetric: "Plus de 40 établissements sensibilisés à Kigali et environs",
          targetAudience: "Élèves et étudiants âgés de 13 à 25 ans",
          iconName: "GraduationCap",
        },
        {
          id: "family-guidance",
          title: "Conseil & Soutien aux Familles",
          tagline: "Donner aux parents les clés pour soutenir sans stigmatiser",
          description: "Quand un enfant sombre dans la drogue, c'est tout le foyer qui saigne. STS offre un espace d'écoute privé pour les parents et les fratries, apprenant à désamorcer les réflexes de codépendance tout en maintenant un amour inconditionnel.",
          keyActivities: [
            "Séances de médiation familiale dans un cadre sécurisé et bienveillant",
            "Ateliers sur la différence entre soutien aimant et facilitation toxique",
            "Groupes d'échange entre parents pour rompre l'isolement et prier ensemble",
            "Suivis à domicile pour restaurer un climat de sérénité"
          ],
          impactMetric: "Des dizaines de familles réunies et apaisées",
          targetAudience: "Parents, tuteurs et proches",
          iconName: "Home",
        },
        {
          id: "peer-support",
          title: "Soutien par les Pairs & Mentorat",
          tagline: "Cercles de parole hebdomadaires et entraide fraternelle",
          description: "La dépendance prospère dans la solitude. Nos cercles réguliers à Kigali rassemblent des jeunes en voie de rétablissement pour partager leurs défis réels, célébrer chaque jour de sobriété et s'appuyer sur des aînés passés par là.",
          keyActivities: [
            "Rencontres hebdomadaires sécurisées en petits groupes à Kigali",
            "Parrainage individualisé avec Manishimwe et Bugingo",
            "Permanence d'écoute 24/7 par appel et messagerie WhatsApp",
            "Activités sociales saines (rencontres sportives, randonnées, foi partagée)"
          ],
          impactMetric: "Des cercles vivants forgeant des amitiés saines pour la vie",
          targetAudience: "Jeunes marchant activement vers la sobriété",
          iconName: "Users",
        },
        {
          id: "crisis-aid",
          title: "Aide d'Urgence & Sevrage Médical",
          tagline: "Intervention rapide et passerelle vers les structures hospitalières",
          description: "Un sevrage physique aigu exige une prise en charge médicale stricte. STS ne remplace pas les médecins ; nous agissons comme une passerelle d'urgence guidant les personnes vers les hôpitaux rwandais spécialisés.",
          keyActivities: [
            "Accompagnement d'urgence vers l'Hôpital Neuropsychiatrique de Ndera (Caraes) ou le CHUK",
            "Mise en relation avec des psychiatres et psychologues cliniciens agréés",
            "Désescalade immédiate en cas de crise aiguë ou de détresse psychologique",
            "Planification du suivi post-hospitalisation pour prévenir les rechutes"
          ],
          impactMetric: "Assistance d'urgence active 7 jours sur 7",
          targetAudience: "Personnes en état de sevrage sévère, péril physique ou crise mentale",
          iconName: "HeartPulse",
        },
        {
          id: "reintegration-service",
          title: "Réinsertion par le Service",
          tagline: "Redonner du sens en servant la communauté",
          description: "Le fondement de 'Saved to Serve' est que la liberté durable s'enracine dans le don de soi. Une fois stabilisés, nos membres s'investissent dans des projets d'utilité publique et deviennent des repères pour les nouveaux arrivants.",
          keyActivities: [
            "Participation active à l'Umuganda et embellissement des quartiers",
            "Orientation vers des formations professionnelles (menuiserie, tech, artisanat, mécanique)",
            "Formation des anciens dépendants au rôle d'éducateurs pairs",
            "Restauration des liens sociaux par des actes concrets d'humilité"
          ],
          impactMetric: "De nombreux jeunes engagés activement au service de Kigali",
          targetAudience: "Personnes stabilisées désireuses de reconstruire leur vocation",
          iconName: "Sparkles",
        },
      ],
      needHelpNotice: "Si vous souhaitez accueillir STS dans votre institution ou solliciter un accompagnement, contactez-nous dès maintenant.",
      contactCta: "Prendre Contact",
    },
    contact: {
      badge: "Refuge Sûr",
      title: "Portail de Message Confidentiel & d'Aide",
      subtitle: "Vous pouvez vous exprimer ici en toute liberté. Sans jugement, sans stigmatisation, et sans révélation de votre identité sans votre accord explicite.",
      privacyBannerTitle: "Confidentialité Absolue · Pseudonymes & Anonymat Bienvenus",
      privacyBannerText: "Nous savons combien le regard social sur l'addiction au Rwanda peut être intimidant. Vous n'êtes nullement obligé(e) de donner votre vrai nom. Vous êtes libre d'utiliser un pseudonyme ou de cocher 'Rester Anonyme'. Votre dignité et votre guérison sont notre seule priorité.",
      emergencyBannerTitle: "Urgence Médicale Immédiate / Sevrage Hospitalier (Détox)",
      emergencyBannerText: "Si vous ou un proche présentez des tremblements sévères, des hallucinations ou des symptômes physiques graves liés au sevrage : SAVED TO SERVE agit comme une passerelle d'urgence. Veuillez contacter notre numéro d'urgence ou vous rendre immédiatement aux urgences spécialisées.",
      hospitalList: [
        "Hôpital Neuropsychiatrique Universitaire de Ndera (Caraes Ndera) · Kigali",
        "Centre Hospitalier Universitaire de Kigali (CHUK)",
        "Hôpital Roi Fayçal Rwanda (King Faisal Hospital)",
        "Service d'urgence de l'hôpital de district le plus proche",
      ],
      form: {
        nameLabel: "Votre Nom (ou Pseudonyme / Nom d'emprunt)",
        namePlaceholder: "ex: Keza, Mugisha, ou Ami Anonyme",
        anonymousOption: "Je préfère rester strictement anonyme",
        contactMethodLabel: "Comment préférez-vous être contacté(e) ?",
        contactMethodPlaceholder: "Sélectionnez le moyen souhaité",
        phoneOrEmail: "Numéro de Téléphone (WhatsApp) ou E-mail",
        topicLabel: "Quelle option décrit le mieux votre situation ?",
        topicOptions: [
          { value: "personal_help", label: "Je lutte personnellement contre une addiction et j'ai besoin d'aide" },
          { value: "parent_family", label: "Je suis un parent/proche inquiet pour un membre de ma famille" },
          { value: "medical_detox", label: "Besoin d'orientation urgente pour un sevrage médical hospitalier" },
          { value: "school_visit", label: "Inviter STS pour une intervention (école, église, communauté)" },
          { value: "volunteer_service", label: "Je souhaite soutenir ou devenir bénévole auprès de STS" },
          { value: "other", label: "Autre demande ou question confidentielle" },
        ],
        messageLabel: "Dites-nous quelques mots sur ce que vous traversez",
        messagePlaceholder: "Prenez votre temps. Partagez ce qui vous semble juste. Nous sommes là pour vous écouter.",
        submitBtn: "Envoyer le Message Confidentiel",
        submitting: "Transmission sécurisée...",
        successTitle: "Votre message a été transmis en toute sécurité.",
        successMsg: "Merci pour votre courage. L'un de nos cofondateurs ou mentors dévoués vous répondra très rapidement par le moyen choisi, avec la plus haute bienveillance.",
        sendAnother: "Envoyer un autre message",
      },
      directReach: {
        title: "Nos Coordonnées & Présence à Kigali",
        locationTitle: "Espaces d'Accueil à Kigali",
        locationDesc: "District de Gasabo, Kigali, Rwanda (Rencontres organisées confidentiellement sur rendez-vous)",
        phoneTitle: "Lignes WhatsApp & d'Urgence",
        phoneDesc: "+250 734 300 113 · +250 724 359 185 · +250 781 993 342",
        emailTitle: "E-mails des Cofondateurs",
        emailDesc: "manishimweemmanuel57@gmail.com · buginnocent12@gmail.com",
        hoursTitle: "Disponibilité d'Écoute",
        hoursDesc: "Urgences traitées 24h/24 et 7j/7 ; demandes courantes traitées sous 12 heures.",
      },
    },
    humura: {
      title: "Humura AI",
      subtitle: "Écoute Bienveillante de Premier Recours",
      meaning: "Humura signifie 'Sois rassuré(e) / N'aie pas peur' en Kinyarwanda.",
      status: "Intelligence Empathique · Toujours Présente",
      welcomeMsg: "Bonjour. Je suis Humura AI, à vos côtés au nom de SAVED TO SERVE. Que vous traversiez l'épreuve de l'addiction ou que vous vous fassiez du souci pour un proche, sachez que vous êtes en lieu sûr. Comment puis-je vous soutenir aujourd'hui ?",
      inputPlaceholder: "Écrivez ici vos pensées ou questions en toute sérénité...",
      sendBtn: "Envoyer",
      disclaimer: "Humura AI offre un réconfort humain et une orientation bienveillante. Pour un sevrage médical aigu, veuillez consulter un médecin ou utiliser notre page Contact.",
      quickPrompts: [
        "Je me sens prisonnier de la drogue et ne sais par où commencer.",
        "Comment en parler à mes parents sans qu'ils me rejettent ?",
        "Où peut-on faire un sevrage médical (détox) au Rwanda ?",
        "Puis-je échanger en privé avec Emmanuel ou Innocent ?",
      ],
      crisisHelpBtn: "Urgences & Hôpitaux Partenaires",
      contactFormBtn: "Ouvrir le Formulaire Privé",
    },
    dailyVerse: {
      title: "Verset de Grâce & de Seconde Chance",
      subtitle: "Des paroles qui ont ancré Emmanuel et Innocent dans leurs saisons les plus sombres.",
      verses: [
        {
          text: "Si quelqu'un est en Christ, il est une nouvelle créature. Les choses anciennes sont passées ; voici, toutes choses sont devenues nouvelles.",
          reference: "2 Corinthiens 5:17",
          theme: "Renouvellement Total",
        },
        {
          text: "Car je connais les projets que j'ai formés sur vous, dit l'Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l'espérance.",
          reference: "Jérémie 29:11",
          theme: "Espérance Inébranlable",
        },
        {
          text: "Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos. Prenez mon joug sur vous et recevez mes instructions, car je suis doux et humble de cœur.",
          reference: "Matthieu 11:28-29",
          theme: "Repos pour les Cœurs Meurtris",
        },
        {
          text: "Je vous remplacerai les années qu'ont dévorées les sauterelles... Vous mangerez et vous vous rassasierez, et vous célébrerez le nom de l'Éternel.",
          reference: "Joël 2:25-26",
          theme: "Restauration des Années Perdues",
        },
      ],
      nextVerseBtn: "Lire une Autre Méditation",
    },
    footer: {
      aboutText: "SAVED TO SERVE est un mouvement contre la toxicomanie mené par des jeunes à Kigali, au Rwanda. Ancrés dans la vérité sans fard, le témoignage vécu et la foi, nous cheminons avec les jeunes et les familles pour prouver que le passé d'une personne ne doit jamais décider de son avenir.",
      quickLinks: "Navigation Rapide",
      crisisHotlineTitle: "Aide d'Urgence",
      crisisHotlineText: "Si vous ou un proche êtes en détresse immédiate, n'attendez pas. Nous marchons avec vous vers les soins médicaux.",
      hospitalBridgeTitle: "Passerelle Médicale au Rwanda",
      hospitalBridgeText: "Coordination directe avec l'Hôpital Neuropsychiatrique de Ndera (Caraes), le CHUK et les hôpitaux de district.",
      truthBadge: "100% Authentique · Zéro Récit Fabriqué · Kigali, Rwanda",
      allRights: "SAVED TO SERVE (STS). Tous droits réservés. Kigali, Rwanda.",
    },
  },
};

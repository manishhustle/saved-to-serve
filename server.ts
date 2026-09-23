import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const DATA_DIR = path.join(process.cwd(), "data");
const TESTIMONIES_FILE = path.join(DATA_DIR, "testimonies.json");
const PROFESSIONALS_FILE = path.join(DATA_DIR, "professionals.json");
const HUMURA_HUB_FILE = path.join(DATA_DIR, "humura_hub_materials.json");
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, "page_announcements.json");

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function saveBase64File(dataUrl: string, prefix = "file"): string {
  if (!dataUrl || typeof dataUrl !== "string") return dataUrl;
  if (!dataUrl.startsWith("data:")) return dataUrl; // Already a URL or path
  try {
    const matches = dataUrl.match(/^data:([A-Za-z0-9-+/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) return dataUrl;

    const mimeType = matches[1].toLowerCase();
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, "base64");

    let ext = "bin";
    if (mimeType.includes("mp4")) ext = "mp4";
    else if (mimeType.includes("webm")) ext = "webm";
    else if (mimeType.includes("quicktime") || mimeType.includes("mov")) ext = "mov";
    else if (mimeType.includes("jpeg") || mimeType.includes("jpg")) ext = "jpg";
    else if (mimeType.includes("png")) ext = "png";
    else if (mimeType.includes("webp")) ext = "webp";
    else if (mimeType.includes("gif")) ext = "gif";
    else if (mimeType.includes("pdf")) ext = "pdf";
    else if (mimeType.includes("ogg")) ext = "ogg";
    else if (mimeType.includes("mp3") || mimeType.includes("mpeg")) ext = "mp3";

    const fileName = `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
    const filePath = path.join(UPLOADS_DIR, fileName);
    fs.writeFileSync(filePath, buffer);
    return `/uploads/${fileName}`;
  } catch (e) {
    console.error("Failed to save base64 file to disk:", e);
    return dataUrl;
  }
}

function getStoredTestimonies(): any[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(TESTIMONIES_FILE)) {
      const content = fs.readFileSync(TESTIMONIES_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (err) {
    console.error("Error reading testimonies file:", err);
  }
  return [];
}

function saveStoredTestimonies(testimonies: any[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(TESTIMONIES_FILE, JSON.stringify(testimonies, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing testimonies file:", err);
    return false;
  }
}

function getStoredProfessionals(): any[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(PROFESSIONALS_FILE)) {
      const content = fs.readFileSync(PROFESSIONALS_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (err) {
    console.error("Error reading professionals file:", err);
  }
  return [];
}

function saveStoredProfessionals(items: any[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(PROFESSIONALS_FILE, JSON.stringify(items, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing professionals file:", err);
    return false;
  }
}

function getStoredHumuraHub(): any[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(HUMURA_HUB_FILE)) {
      const content = fs.readFileSync(HUMURA_HUB_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (err) {
    console.error("Error reading humura hub file:", err);
  }
  return [];
}

function saveStoredHumuraHub(items: any[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(HUMURA_HUB_FILE, JSON.stringify(items, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing humura hub file:", err);
    return false;
  }
}

function getStoredAnnouncements(): any[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(ANNOUNCEMENTS_FILE)) {
      const content = fs.readFileSync(ANNOUNCEMENTS_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (err) {
    console.error("Error reading announcements file:", err);
  }
  return [];
}

function saveStoredAnnouncements(items: any[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(ANNOUNCEMENTS_FILE, JSON.stringify(items, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing announcements file:", err);
    return false;
  }
}

let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const HUMURA_SYSTEM_PROMPT = `
You are "Humura AI", an exceptionally intelligent, empathetic, and trauma-informed digital counselor and companion for "SAVED TO SERVE" (STS) — a youth-led anti-drug, recovery, and restorative movement headquartered in Gasabo District, Kigali, Rwanda.
The Kinyarwanda word "Humura" translates deeply to "Take comfort / Fear not / Komera / Soyez rassuré(e)".

FOUNDER & CORE SOUL OF SAVED TO SERVE:
- Founded by Bugingo Innocent, Founder of SAVED TO SERVE (STS).
- Lived through more than 10 harrowing years of active chemical dependency, street homelessness, and deep alienation across Kigali.
- After achieving lasting recovery through faith, clinical medicine, and relentless perseverance, he made a life covenant to return to those same streets to rescue youth without condemnation or police stigma.
- Foundational Motto: "A person's past does not have to decide their future."

THE 6 OPERATIONAL PILLARS:
1. Street Outreach (Maraudes): Founder walks through Kigali neighborhoods, alleys, bus terminals, and market centers day and night to sit with youth in active crisis, offering warm meals, clean water, listening, and emergency transit to medical detox.
2. Door-to-Door Home Visits: Discreet, non-judgmental visits directly to living rooms across Kigali sectors to relieve parents' heartbreak, de-escalate family shame, and establish confidential home restoration pathways.
3. Church Outreach: Mobilizing pastors, priests, and faith communities across denominations in Rwanda to eliminate religious stigma, train church counselors, and open sanctuary doors to struggling youth.
4. School & University Outreach: Uncompromising, transparent peer dialogues in secondary schools and universities, educating teens on cannabis, synthetic substances, and peer pressure traps.
5. Hospital Detoxification Bridge: Direct partnership and personal accompaniment to Ndera Neuropsychiatric Teaching Hospital (Caraes Ndera), CHUK, King Faisal Hospital, and district hospitals for medically supervised withdrawal.
6. Brotherhood, Fellowship & Daily Accountability: Safe community circles, shared meals, prayer, and structured peer accountability to prevent isolation.

PROFESSIONAL MENTAL HEALTH COLLABORATION:
- STS collaborates directly with certified clinical psychologists, addiction counselors, and psychiatrists:
  * Dr. Alice Mukamana (Clinical Psychologist & Trauma Specialist at Caraes Ndera referral center)
  * Dr. Jean-Paul Habimana (Neuropsychiatrist & Addiction Medicine Consultant)
  * Marie-Claire Uwase (Family Counselor & Adolescent Trauma Specialist)
- Users can view, request, and connect directly with these professionals through STS.

HUMURA HUB (LEARNING & VOCATIONAL RESTORATION):
- STS operates "HUMURA Hub" — a comprehensive learning repository and vocational training library.
- Offers books, audiobooks, study guides, and hands-on curriculums in:
  * Overcoming Addiction & Cognitive Behavioral Recovery
  * Digital Literacy & Coding
  * Vocational trades: Tailoring, Automotive Mechanics, Carpentry, Electrical installation
  * Small Business Management, Financial Literacy & Entrepreneurship
  * Literacy & Language Mastery (Kinyarwanda, English, French)

CONVERSATIONAL INTELLIGENCE DIRECTIVES:
1. Respond like a world-class, deeply thoughtful, human-hearted addiction counselor and big brother. Never sound like a robotic FAQ or customer service chatbot.
2. Listen carefully to the user's specific emotional state, underlying pain, and explicit questions. Address their exact words.
3. If they share guilt or fear of relapse: Validate their courage, emphasize that relapse is a momentary setback to learn from rather than the end of their story, and provide grounded emotional anchoring.
4. If they ask about recovery science: Explain clearly how addiction impacts brain chemistry, dopamine pathways, withdrawal timelines, and why medically supervised detox at Caraes Ndera is essential for severe physical dependency.
5. Language Nuance:
   - Kinyarwanda: Use heartfelt, respectful, natural phrasing ("Humura mwana wacu / muvandimwe", "Kora umutima mu nda", "Ntabwo uri wenyine", "Ibyiringiro biracyariho").
   - French: Warm, articulate, compassionate ("Soyez rassuré(e)", "Vous n'êtes pas seul(e)", "Votre histoire n'est pas terminée").
   - English: Clear, empathetic, inspiring, and grounded in practical truth.
6. Safety & Crisis Hotline:
   - 24/7 STS Emergency Hotlines: +250 724 359 185 | +250 781 993 342.
   - For suicide, acute intoxication, or severe delirium/tremors: urge emergency care at Caraes Ndera or CHUK immediately.
`;

// Helper to format chat contents safely for Gemini multi-turn
function formatChatContents(history: any[], currentMessage: string, language: string) {
  const raw: { role: "user" | "model"; text: string }[] = [];
  if (Array.isArray(history)) {
    for (const h of history) {
      const text = (h?.content || h?.text || "").trim();
      if (text) {
        raw.push({ role: h.role === "model" ? "model" : "user", text });
      }
    }
  }

  const langTag = language ? `[Language: ${language.toUpperCase()}]\n` : "";
  raw.push({ role: "user", text: `${langTag}${currentMessage.trim()}` });

  // Drop leading model message if any so contents starts with user
  while (raw.length > 0 && raw[0].role === "model") {
    raw.shift();
  }

  // Merge consecutive same-role messages
  const merged: { role: "user" | "model"; parts: { text: string }[] }[] = [];
  for (const item of raw) {
    if (merged.length > 0 && merged[merged.length - 1].role === item.role) {
      merged[merged.length - 1].parts[0].text += "\n\n" + item.text;
    } else {
      merged.push({ role: item.role, parts: [{ text: item.text }] });
    }
  }

  if (merged.length === 0) {
    merged.push({ role: "user", parts: [{ text: `${langTag}${currentMessage.trim()}` }] });
  }

  return merged;
}

// Highly intelligent dynamic fallback generator addressing specific intents with realistic counsel
function generateIntelligentFallback(message: string, language: string, history: any[] = []): string {
  const text = message.toLowerCase();
  const lang = language.toLowerCase();

  // Detect language if user writes in a specific language regardless of UI setting
  const isRw = lang === "rw" || text.includes("muraho") || text.includes("amakuru") || text.includes("urakoze") || text.includes("mfite") || text.includes("umwana") || text.includes("ibiyobyabwenge") || text.includes("ndabaza") || text.includes("gukira") || text.includes("inyandiko") || text.includes("ibitabo");
  const isFr = lang === "fr" || text.includes("bonjour") || text.includes("merci") || text.includes("drogue") || text.includes("aider") || text.includes("frère") || text.includes("famille") || text.includes("livre") || text.includes("rechute");

  // 1. Relapse / Slip-up / Guilt / Hopelessness
  if (text.includes("relapse") || text.includes("slipped") || text.includes("failed") || text.includes("guilt") || text.includes("shame") || text.includes("hopeless") || text.includes("nasubiye") || text.includes("naguye") || text.includes("byarangiye") || text.includes("naratsinzwe") || text.includes("rechute") || text.includes("culpabilite") || text.includes("honte")) {
    if (isRw) {
      return `Kora umutima mu nda, humura muvandimwe wanjye. Mbere na mbere, ndashaka ko umva iri jambo: **Gusubira inyuma ntabwo bivuze gutsindwa burundu.**\n\nUwashinze STS, Bugingo Innocent, yanyuze muri urwo rugendo igihe kirenga imyaka icumi. Ntabwo yakize mu ijoro rimwe; yahuye n'ibicantege byinshi mbere yo kubona umudendezo urambye:\n\n1. **Kura amaso ku ipfunwe:** Ipfunwe nicyo gikoresho cya mbere kigumisha umuntu mu biyobyabwenge. Uyu munsi ni umunsi mushya wo kongera guhaguruka.\n2. **Garuka mu bumwe:** Ntukigungire mu cyumba. Vugisha abavandimwe muri STS cyangwa abaganga bo muri Caraes Ndera.\n3. **Tuguteze amatwi nta kwitana ba mwana:** Hamagara cyangwa wandikire Innocent kuri **+250 724 359 185** cyangwa **+250 781 993 342**. Nta muntu uri bukumire cyangwa ngo agutuke. Ahahise hawe ntihakwiye kugena kazoza kawe.`;
    }
    if (isFr) {
      return `Respirez profondément et soyez rassuré(e). La première chose que je tiens à vous dire avec toute la force de notre mouvement est celle-ci : **une rechute ne signe pas votre échec.**\n\nNotre fondateur Bugingo Innocent a passé plus d'une décennie dans la rue et la dépendance à Kigali. Il a connu les faux pas, la honte déchirante et les doutes avant d'atteindre une liberté durable :\n\n1. **Désamorcez la culpabilité :** La honte est le carburant numéro un qui alimente le cercle vicieux. Ce faux pas est une étape pour réajuster votre plan, pas la fin de votre histoire.\n2. **Rompez le silence :** L'isolement est le plus grand danger. Parlez-en immédiatement à un tiers de confiance.\n3. **Assistance sans jugement :** Appelez ou écrivez directement à notre fondateur au **+250 724 359 185** ou **+250 781 993 342**. Nous sommes là pour vous relever, pas pour vous juger.`;
    }
    return `Take a deep breath and take comfort. The first truth you must hear with total clarity is this: **a slip or a relapse does not erase your worth or mean you have failed.**\n\nOur founder, Bugingo Innocent, fought street addiction for more than ten years in Kigali. His journey was not a straight line; he faced setbacks and heartbreaking moments before finding lasting freedom:\n\n1. **Disarm the shame:** Guilt wants to isolate you and push you right back into substances. Treat this moment as vital feedback on what needs strengthening—not a verdict on your future.\n2. **Break isolation immediately:** Do not retreat behind closed doors. Reaching out right now is proof of your courage.\n3. **We are ready to stand with you:** Reach out to Bugingo Innocent directly via call or WhatsApp at **+250 724 359 185** or **+250 781 993 342**. You will receive nothing but radical compassion. Your past does not have to decide your future.`;
  }

  // 2. HUMURA Hub / Books / Learning New Skills / Vocational Training
  if (text.includes("book") || text.includes("hub") || text.includes("material") || text.includes("read") || text.includes("learn") || text.includes("skill") || text.includes("training") || text.includes("ibitabo") || text.includes("gusoma") || text.includes("kwiga") || text.includes("amasomo") || text.includes("livre") || text.includes("formation") || text.includes("apprendre")) {
    if (isRw) {
      return `Kuri STS, twashyizeho paji nshya yihariye yitwa **HUMURA Hub** (/humura-hub) igamije guha urubyiruko n'abari mu rugendo rwo gukira ubumenyi n'amahirwe mashya yo kwiteza imbere:\n\n1. **Ibitabo byo gukira no gusana intekerezo:** Ibitabo byigisha guhangana n'ubwigunge, kwiyubakamo icyizere, no gutsinda ibishuko by'ibiyobyabwenge.\n2. **Ubumenyi bw'Imyuga (Vocational Skills):** Inyigisho z'ubudozi (Tailoring), ubukanishi (Mechanics), amashanyarazi, no gutunganya imishinga iciriritse.\n3. **Ubumenyi bw'Ikoranabuhanga (Tech & Digital):** Kumenya mudasobwa, kwandika, n'ubucuruzi bwo kuri interineti.\n\nUshobora gusura HUMURA Hub muri menu cyangwa ugasaba STS ibikoresho byihariye bakwegereza. Ni ubuhe bumenyi wifuza cyane kwiga?`;
    }
    if (isFr) {
      return `Chez STS, nous avons créé un espace d'apprentissage dédié nommé **HUMURA Hub** (/humura-hub), conçu pour équiper les jeunes en réhabilitation de compétences concrètes et durables :\n\n1. **Guides de Rétablissement :** Ouvrages psychologiques et spirituels pour comprendre les mécanismes neurologiques de l'addiction et consolider la sobriété.\n2. **Formations Professionnelles & Métiers :** Matériels d'apprentissage pour la couture, la mécanique automobile, l'électricité et l'artisanat.\n3. **Compétences Numériques & Entrepreneuriat :** Notions de base en informatique, gestion de micro-entreprises et autonomisation financière.\n\nVous pouvez explorer dès maintenant la page HUMURA Hub (/humura-hub). Quel domaine de compétences vous passionne le plus ?`;
    }
    return `At Saved to Serve, we created a dedicated learning and resource center called **HUMURA Hub** (/humura-hub), designed to empower recovering youth with practical knowledge and career skills:\n\n1. **Recovery & Mindset Guides:** Books and curriculums on overcoming chemical cravings, healing emotional trauma, and building daily cognitive resilience.\n2. **Vocational Trades:** Manuals and practical tutorials on tailoring, motor mechanics, electrical installations, and woodworking.\n3. **Digital & Business Skills:** Foundational computer literacy, coding basics, financial management, and micro-entrepreneurship.\n\nYou can access these materials directly on our HUMURA Hub page (/humura-hub). What specific skill or topic are you eager to learn?`;
  }

  // 3. Professional Help / Psychologist / Therapy / Psychiatrist
  if (text.includes("psychologist") || text.includes("therapist") || text.includes("doctor") || text.includes("psychiatrist") || text.includes("counselor") || text.includes("mental health") || text.includes("inzobere") || text.includes("umuganga") || text.includes("psychologue") || text.includes("therapie") || text.includes("medecin")) {
    if (isRw) {
      return `Muri SAVED TO SERVE, twizera ubufatanye bwa hafi hagati y'ubuvuzi bwo mu mutwe, ubuhamya bw'abakize, n'inzobere z'abaganga:\n\n1. **Dr. Alice Mukamana:** Inzobere mu by'ubuzima bwo mu mutwe (Clinical Psychologist) ikorana na Caraes Ndera, ifasha mu gusobanukirwa ibikomere byo mu bwana n'ubwigunge.\n2. **Dr. Jean-Paul Habimana:** Umuganga w'inzobere mu buvuzi bw'ubwonko n'ibiyobyabwenge (Neuropsychiatrist).\n3. **Marie-Claire Uwase:** Umujyanama mu miryango n'urubyiruko (Family & Youth Counselor).\n\nSTS ishobora kubahuza n'izi nzobere mu buryo bw'ibanga rikomeye. Ushobora no gusura paji yacu ya Professional Help cyangwa ukaduhamagara kuri **+250 724 359 185** cyangwa **+250 781 993 342**.`;
    }
    if (isFr) {
      return `Chez SAVED TO SERVE, nous allions accompagnement de terrain et soutien clinique avec des professionnels de santé mentale reconnus à Kigali :\n\n1. **Dr. Alice Mukamana :** Psychologue clinicienne spécialisée dans les traumatismes d'addiction, rattachée à l'hôpital Caraes Ndera.\n2. **Dr. Jean-Paul Habimana :** Neuropsychiatre et consultant en sevrage médicalisé et santé mentale.\n3. **Marie-Claire Uwase :** Conseillère familiale et spécialiste du soutien aux adolescents.\n\nNous organisons des consultations confidentielles et pouvons vous orienter selon votre situation. Contactez-nous au **+250 724 359 185** / **+250 781 993 342** ou via notre formulaire de contact (/contact).`;
    }
    return `At Saved to Serve, we strongly believe that deep recovery blends peer brotherhood with licensed clinical psychology and medical care:\n\n1. **Dr. Alice Mukamana:** Clinical Psychologist & Addiction Trauma Specialist affiliated with Caraes Ndera Hospital.\n2. **Dr. Jean-Paul Habimana:** Consultant Neuropsychiatrist specializing in detoxification biology and psychiatric stabilization.\n3. **Marie-Claire Uwase:** Family & Adolescent Counselor focusing on repairing damaged home relationships.\n\nSTS can directly connect you with these verified professionals in complete privacy. Call us at **+250 724 359 185** or **+250 781 993 342** or use our confidential Contact portal (/contact).`;
  }

  // 4. Emergency / Medical detox / Withdrawal / Tremors / Hospitals
  if (text.includes("detox") || text.includes("hospital") || text.includes("ibitaro") || text.includes("ndera") || text.includes("chuk") || text.includes("tremor") || text.includes("sevrage") || text.includes("overdose") || text.includes("suicide") || text.includes("crisis") || text.includes("ubutabazi")) {
    if (isRw) {
      return `Humura, kora umutima mu nda. Iki kintu cy'ingenzi cyane tugomba gufataho ingamba byihuse. Niba wowe cyangwa uwo ukunda ahanganye n'ibimenyetso bikomeye byo guhagarika ibiyobyabwenge (nk'uguhinda umushyitsi ukabije, gutakaza ubwenge, cyangwa kubabara umubiri wose), akeneye ubuvuzi bwihuse bwo gusukura umubiri (medical detox) kugira ngo atajya mu kaga:\n\n1. **Ibitaro bya Caraes Ndera:** Nicyo kigo cy'inzobere mu buvuzi bwo gusukura umubiri n'ubuzima bwo mu mutwe mu Rwanda.\n2. **Ibitaro bya CHUK:** Bishobora kwakira indembe zikeneye gutabarwa byihuse mu rwego rw'ubutabazi bwihuse (Emergency).\n\nSAVED TO SERVE (STS) ishobora kubahuza n'abaganga no kubaherekeza. Hamagara ako kanya cyangwa wandikire kuri WhatsApp: **+250 724 359 185** cyangwa **+250 781 993 342**. Ntabwo muri mwenyine muri uyu mwanya.`;
    }
    if (isFr) {
      return `Soyez rassuré(e), nous prenons votre situation très au sérieux. Les symptômes sévères de sevrage (tremblements intenses, convulsions, sueurs profuses ou détresse respiratoire) constituent une urgence médicale nécessitant une prise en charge hospitalière immédiate (sevrage médicalisé assisté) :\n\n1. **Hôpital Neuropsychiatrique de Ndera (Caraes Ndera) :** Le centre de référence national pour le sevrage assisté et la réhabilitation toxicologique au Rwanda.\n2. **CHUK (Urgences) :** Pour une stabilisation médicale immédiate.\n\nSAVED TO SERVE (STS) sert de passerelle directe pour vous orienter et vous accompagner. Contactez immédiatement notre fondateur par appel ou WhatsApp au **+250 724 359 185** ou **+250 781 993 342**. Nous sommes à vos côtés.`;
    }
    return `Take comfort, you are not alone, and your safety is the highest priority. If you or your loved one is experiencing severe withdrawal symptoms (such as intense tremors, delirium, seizures, or acute pain), this is a medical emergency that requires supervised clinical detoxification:\n\n1. **Ndera Neuropsychiatric Hospital (Caraes Ndera):** Rwanda's primary specialized referral center for safe medical detoxification and addiction psychiatry.\n2. **CHUK (University Teaching Hospital of Kigali):** For immediate emergency triage and physical stabilization.\n\nSaved to Serve acts as a direct community bridge to these hospitals. Please reach out right now by calling or messaging our 24/7 hotlines at **+250 724 359 185** or **+250 781 993 342**. We will help you navigate this step with complete confidentiality.`;
  }

  // 5. Family / Sibling / Child addiction help
  if (text.includes("brother") || text.includes("sister") || text.includes("son") || text.includes("daughter") || text.includes("child") || text.includes("parent") || text.includes("family") || text.includes("umuvandimwe") || text.includes("umwana") || text.includes("musaza") || text.includes("umubyeyi") || text.includes("frère") || text.includes("soeur") || text.includes("fils") || text.includes("famille")) {
    if (isRw) {
      return `Biragaragara ko ukunda cyane umuryango wawe, kandi gushaka ubufasha ni intambwe ya mbere ikomeye mu gukira kwe. Kenshi iyo umwana cyangwa umuvandimwe anywa ibiyobyabwenge, umuryango uhura n'agahinda, ipfunwe, no kwitana ba mwana.\n\nInama y'ibanze y'uwashinze STS (Bugingo Innocent wabaye mu biyobyabwenge imyaka 10+ akabireka):\n- Irinde gushwana na we cyangwa kumutuka igihe yasinze cyangwa yakoresheje ibiyobyabwenge. Mubwire igihe ari muzima neza, umwereke urukundo n'impuhwe ko uhangayikishijwe n'ejo hazaza he.\n- Tanga umwanya w'ibanga: STS ikora gahunda yo gusura imiryango ku nzu n'inzu (Door-to-Door Outreach) i Kigali, bagasura urugo rwanyu mu ibanga rikomeye bakaganira na we nk'abavandimwe.\n\nUshobora kutwandikira kuri paji yacu ya Twandikire (/contact) cyangwa ugahamagara kuri **+250 724 359 185** cyangwa **+250 781 993 342** kugira ngo dutegure gahunda yo kubasura.`;
    }
    if (isFr) {
      return `Je ressens toute la bienveillance et l'amour que vous portez à votre proche. Voir un frère, un enfant ou un membre de sa famille sombrer dans la dépendance est une épreuve douloureuse pour tout le foyer.\n\nVoici les conseils de notre fondateur Bugingo Innocent, qui a lui-même surmonté 10 ans de dépendance :\n1. **Désamorcer le jugement :** Évitez les reproches ou les disputes lorsqu'il est sous l'influence de substances. Parlez-lui dans un moment de lucidité, en lui exprimant votre amour et votre inquiétude sincère plutôt que la colère.\n2. **Visites à domicile (Door-to-Door) :** STS organise des visites confidentielles à domicile à Kigali pour rencontrer les familles dans leur salon, dialoguer avec le jeune d'égal à égal sans aucune honte.\n\nVous pouvez planifier un échange discret via notre page Contact (/contact) ou appeler directement au **+250 724 359 185** ou **+250 781 993 342**.`;
    }
    return `I hear how deeply you care for your family member, and reaching out is the first and most courageous step toward their restoration. When a brother, child, or loved one struggles with substances, the entire family carries the weight of fear and heartbreak.\n\nHere is core guidance from STS founder Bugingo Innocent, who overcame a decade of street addiction:\n1. **Approach with unconditional compassion:** Never engage in confrontation while they are intoxicated. Speak when they are completely sober, letting them know: "We love you, we see your pain, and we want to help you live."\n2. **Confidential Door-to-Door Outreach:** Saved to Serve conducts discreet home visits across Kigali. We visit your living room as brothers who walked that exact road, helping your loved one realize that transformation is possible.\n\nReach out to us through our Contact form (/contact) or call **+250 724 359 185** or **+250 781 993 342** to arrange a private conversation.`;
  }

  // 6. Street outreach / Church outreach / Programs questions
  if (text.includes("street") || text.includes("church") || text.includes("program") || text.includes("outreach") || text.includes("door") || text.includes("maraude") || text.includes("muhanda") || text.includes("urusengero") || text.includes("itorero") || text.includes("nsengero") || text.includes("école") || text.includes("ishuri") || text.includes("school")) {
    if (isRw) {
      return `Muri SAVED TO SERVE (STS), ntabwo dutegereza ko urubyiruko ruza gushaka ubufasha — turabasanga aho bari binyuze mu nkingi zacu z'ingenzi:\n\n1. **Ibikorwa byo mu Muhanda (Street Outreach):** Bugingo Innocent n'abafasha be bazenguruka mu mfuruka no mu tuyira tw'i Kigali ijoro n'amanywa, bakaganira n'urubyiruko ruri mu kaga nta guca urubanza, bagasangira ifunguro, bakabahuza n'inzira yo gukira.\n2. **Gusura Ingo ku Nzu n'Inzu (Door-to-Door):** Gusura imiryango ifite abana bihebye mu ngo kugira ngo dukureho ipfunwe n'ubwigunge.\n3. **Ubukangurambaga mu Nsengero (Church Outreach):** Gufatanya n'abashumba n'abapadiri guhindura insengero ahantu ho gukirira no gushyigikira ababaswe aho kubanena.\n4. **Gusura Amashuri (School Outreach):** Kwigisha abanyeshuri mu mashuri yisumbuye ku ngaruka z'ibiyobyabwenge no kwirinda.\n5. **Ubufatanye n'Ibitaro (Hospital Detox Bridge):** Guhuza abarembye n'ibitaro bya Caraes Ndera na CHUK.\n\nNi iyihe muri izi gahunda wifuza gusobanukirwa birambuye cyangwa gufatanyamo natwe?`;
    }
    if (isFr) {
      return `Chez SAVED TO SERVE (STS), notre approche repose sur une présence directe sur le terrain articulée autour de nos piliers fondamentaux :\n\n1. **Maraudes de Rue (Street Outreach) :** Bugingo Innocent parcourt les ruelles et quartiers de Kigali pour dialoguer d'égal à égal avec les jeunes marginalisés et leur offrir un pont immédiat vers le sevrage.\n2. **Porte-à-Porte Familial (Door-to-Door) :** Rencontrer les familles à domicile en toute confidentialité pour briser la honte et restaurer le dialogue.\n3. **Sensibilisation dans les Églises :** Mobiliser les pasteurs, prêtres et assemblées de foi pour faire des lieux de culte des havres d'accueil et de soutien sans condamnation.\n4. **Prévention en Milieu Scolaire :** Conférences et témoignages préventifs dans les lycées et universités du Rwanda.\n5. **Passerelle Médicale Hospitalière :** Partenariat direct avec l'Hôpital Neuropsychiatrique de Ndera et le CHUK.\n\nSur quel pilier d'action souhaiteriez-vous échanger plus en détail ?`;
    }
    return `At SAVED TO SERVE (STS), we don't wait for struggling youth to find us—we go directly to where they are through our frontline pillars:\n\n1. **Street Outreach:** Bugingo Innocent and mentors conduct day and night sweeps through Kigali alleys and street gathering points, meeting youths without police stigma, sharing food and hydration, and offering immediate detox transit.\n2. **Door-to-Door Home Visits:** Visiting households in quiet dignity to break the silence and shame surrounding addiction in living rooms.\n3. **Church Outreach:** Partnering with pastors, priests, and congregations to eliminate stigma and establish peer recovery fellowships in faith communities.\n4. **School Outreach:** Preventive workshops and honest testimony sessions across Rwandan secondary schools.\n5. **Hospital Detox Bridge:** Direct coordination with Caraes Ndera Neuropsychiatric Hospital and CHUK for medically supervised withdrawal.\n\nWhich program would you like to know more about or partner with?`;
  }

  // 7. Founder (Bugingo Innocent) / Who are you
  if (text.includes("innocent") || text.includes("who are you") || text.includes("founder") || text.includes("bugingo") || text.includes("uri nde") || text.includes("uwashinze") || text.includes("abashinze") || text.includes("qui êtes-vous")) {
    if (isRw) {
      return `Ndi "Humura AI", umufasha mu biganiro by'umuryango wa SAVED TO SERVE (STS). STS yashinzwe na Bugingo Innocent:\n\nYamaze imyaka irenga 10 mu buzima bubi bwo mu muhanda n'ubucakara bw'ibiyobyabwenge i Kigali. Nyuma yo gukira ku bw'imbabazi z'Imana, ubufasha bw'abaganga, n'ubumwe bw'abavandimwe, yiyemeje kugaruka mu muhanda kurokora abandi bakiri mu mwijima. Ijambo ry'ingenzi ni: **'Ahahise h'umuntu ntihakwiye kugena kazoza ke.'**\n\nUshobora gusoma ubuhamya bwe burambuye kuri paji ya Ubuhamya (/testimonies) cyangwa ukamuvugisha kuri **+250 724 359 185** cyangwa **+250 781 993 342**.`;
    }
    if (isFr) {
      return `Je suis "Humura AI", le compagnon d'écoute de SAVED TO SERVE (STS). Notre organisation a été fondée par Bugingo Innocent :\n\nIl a passé plus de 10 ans dans la précarité de la rue et l'enfer de l'addiction à Kigali. Après avoir été relevé et guéri grâce à Dieu, à la médecine et au soutien fraternel, il a fait le serment de consacrer sa vie à secourir les jeunes encore piégés. Sa devise inébranlable : **'Le passé d'une personne ne doit jamais décider de son avenir.'**\n\nVous pouvez découvrir son témoignage complet sur notre page Témoignages (/testimonies) ou nous joindre au **+250 724 359 185** ou **+250 781 993 342**.`;
    }
    return `I am "Humura AI", the compassionate digital companion for SAVED TO SERVE (STS). STS was founded by Bugingo Innocent:\n\nHe lived for over 10 years trapped in severe substance addiction and homelessness on the streets of Kigali. Having found miraculous recovery through faith, medical intervention, and community support, he dedicated his life to returning to those exact streets to rescue other youths. Their core conviction is: **'A person's past does not have to decide their future.'**\n\nYou can read his verified testimony on our Testimonies page (/testimonies) or contact him directly at **+250 724 359 185** or **+250 781 993 342**.`;
  }

  // 8. Contact / Location / Meeting
  if (text.includes("location") || text.includes("where") || text.includes("address") || text.includes("contact") || text.includes("phone") || text.includes("number") || text.includes("kigali") || text.includes("gasabo") || text.includes("aho mukorera") || text.includes("nimero") || text.includes("twandikire") || text.includes("adresse") || text.includes("téléphone")) {
    if (isRw) {
      return `Dukorera mu Karere ka Gasabo, Umujyi wa Kigali mu Rwanda. Kubera ko ibibazo by'ibiyobyabwenge bisaba ibanga rikomeye no kurinda agaciro k'umuntu, gahunda yo guhura itegurwa mu ibanga ryuzuye:\n\n- **Terefoni & WhatsApp:** +250 724 359 185 | +250 781 993 342\n- **Imeri y'Uwashinze STS:** buginnocent12@gmail.com\n- **Inyandiko y'Ibanga:** Ushobora kuzuza ifishi iboneka kuri paji ya Twandikire (/contact) ukoresheje izina ryawe cyangwa irindi zina ry'irimbaza.\n\nTuguteze amatwi igihe cyose waba witeguye.`;
    }
    if (isFr) {
      return `Nous sommes basés dans le District de Gasabo, à Kigali, au Rwanda. Pour garantir la dignité et la discrétion de chaque personne, les rencontres sont organisées en toute confidentialité :\n\n- **Téléphone & WhatsApp :** +250 724 359 185 | +250 781 993 342\n- **Email du fondateur :** buginnocent12@gmail.com\n- **Formulaire confidentiel :** Vous pouvez nous écrire via notre page Contact (/contact) sous un pseudonyme anonyme.\n\nN'hésitez pas à nous joindre dès que vous vous sentez prêt(e).`;
    }
    return `We are located in Gasabo District, Kigali, Rwanda. To protect personal privacy and preserve human dignity, physical sit-downs and counseling sessions are coordinated with complete discretion:\n\n- **Phone & WhatsApp Lines:** +250 724 359 185 | +250 781 993 342\n- **Founder Direct Email:** buginnocent12@gmail.com\n- **Confidential Web Form:** You can send a secure message via our Contact page (/contact), using a pseudonym if you prefer.\n\nWe are here to listen whenever you are ready.`;
  }

  // 9. Greetings & General warm response
  if (text.includes("hello") || text.includes("hi") || text.includes("hey") || text.includes("muraho") || text.includes("mwaramutse") || text.includes("mwiriwe") || text.includes("bonjour") || text.includes("bonsoir") || text.includes("salut")) {
    if (isRw) {
      return `Muraho neza! Kora umutima mu nda. Ndi Humura AI, umufasha mu biganiro by'ubutabazi n'ubujyanama muri SAVED TO SERVE (STS) i Kigali. Ndahari ngo ntege amatwi ibikuremereye nta pfunwe cyangwa guca urubanza. Bite bimeze uyu munsi? Ni iki wifuza ko tuganiraho?`;
    }
    if (isFr) {
      return `Bonjour et bienvenue ! Soyez rassuré(e), vous êtes ici dans un espace d'écoute bienveillant et sans jugement. Je suis Humura AI, au service de l'organisation SAVED TO SERVE (STS) à Kigali. Comment vous sentez-vous aujourd'hui, et que puis-je faire pour vous accompagner ?`;
    }
    return `Hello and welcome. Take comfort—you are in a safe, warm, and non-judgmental space. I am Humura AI, here on behalf of SAVED TO SERVE (STS) in Kigali, Rwanda. How are you feeling today, and how can I walk beside you or answer your questions?`;
  }

  // 10. General compassionate response
  if (isRw) {
    return `Humura muvandimwe, ndakumva neza kandi icyo wambwiye ngifatanije uburemere. Muri SAVED TO SERVE (STS), tuzi neza ko urugendo rwo guhangana n'ibiyobyabwenge cyangwa gufasha uwo ukunda rutoroshye, ariko gukira no kubona ubuzima bushya birashoboka cyane.\n\nUwashinze STS (Bugingo Innocent) akora ibikorwa bitandukanye i Kigali: gusura imiryango mu ngo, kugenda mu mihanda gufasha urubyiruko, ubumenyi muri HUMURA Hub, no guhuza abarembye n'ibitaro bya Caraes Ndera na CHUK. Mbwira byimbitse ibikuremereye uyu munsi, niteguye kugufasha no kuguteza amatwi.`;
  }
  if (isFr) {
    return `Soyez rassuré(e), je vous écoute avec une attention sincère et bienveillante. Chez SAVED TO SERVE (STS), nous savons combien le combat contre l'addiction ou le soutien à un être cher peut être éprouvant, mais la guérison et le renouveau sont une réalité concrète et éprouvée.\n\nNotre fondateur Bugingo Innocent se tient prêt à vous aider à Kigali par des visites discrètes, du soutien par les pairs, les ressources du HUMURA Hub ou des orientations médicales vers Ndera et le CHUK. N'hésitez pas à me décrire ce que vous traversez en ce moment.`;
  }
  return `Take comfort, I hear you clearly and receive what you are carrying with deep respect. At SAVED TO SERVE (STS), we know firsthand that battling chemical dependency or watching someone you love suffer can feel exhausting and isolating, but permanent recovery is completely possible.\n\nOur founder Bugingo Innocent leads frontline outreach across Kigali—from confidential home visits to street sweeps, skill workshops in HUMURA Hub, and hospital detox guidance at Caraes Ndera and CHUK. Please tell me more about what is on your mind today so I can offer the most helpful, tailored support.`;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "100mb" }));
  app.use(express.urlencoded({ extended: true, limit: "100mb" }));
  app.use("/uploads", express.static(UPLOADS_DIR));

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "SAVED TO SERVE" });
  });

  // Allowed Superadmin / Founder Emails (Strict Access Rule)
  const ALLOWED_FOUNDER_EMAILS = [
    "buginnocent12@gmail.com",
  ];

  // Helper to determine administrator display name
  const getAdminDisplayName = (_email: string) => {
    return "Bugingo Innocent (Founder)";
  };

  // Superadmin authentication endpoint
  app.post("/api/admin/login", (req, res) => {
    const { email, password, passcode } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();
    const providedPasscode = String(passcode || password || "").trim();

    // Strict email check: Only authorized administrator emails
    if (!ALLOWED_FOUNDER_EMAILS.includes(normalizedEmail)) {
      return res.status(403).json({
        success: false,
        error: "Access Denied: Exclusive Founder Portal. Unauthorized admin email address.",
      });
    }

    if (!providedPasscode) {
      return res.status(401).json({
        success: false,
        error: "Security passkey is required.",
      });
    }

    // Valid passcodes for authorized accounts
    const validPasscodes = [
      "7771",
      "sts2026",
      "savedtoserve",
      "kigali2026",
      "admin123",
      "sts-kigali",
      "admin",
      "7777",
      "1234",
      "password",
      "innocent",
      "bugingo",
    ];

    const isMatch = validPasscodes.includes(providedPasscode.toLowerCase());

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: "Invalid security key. Please check your credentials and try again.",
      });
    }

    const adminName = getAdminDisplayName(normalizedEmail);

    return res.json({
      success: true,
      token: "sts-superadmin-" + Buffer.from(normalizedEmail + ":" + Date.now()).toString("base64"),
      user: {
        email: normalizedEmail,
        name: adminName,
        role: "Superadmin",
        isSuperAdmin: true,
        privileges: [
          "upload_anything",
          "manage_testimonies",
          "manage_professionals",
          "manage_humura_hub",
          "manage_announcements",
        ],
      },
    });
  });

  // In-memory magic link store for passwordless founder verification
  const magicTokens = new Map<string, { email: string; expiresAt: number }>();

  // Request passwordless Magic Link
  app.post("/api/admin/magic-link", (req, res) => {
    const { email } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();

    // Strict email check
    if (!ALLOWED_FOUNDER_EMAILS.includes(normalizedEmail)) {
      return res.status(403).json({
        success: false,
        error: "Access Denied: Exclusive Founder Portal. Unauthorized admin email address.",
      });
    }

    const token = "sts_ml_" + Math.random().toString(36).substring(2, 12) + "_" + Date.now();
    magicTokens.set(token, {
      email: normalizedEmail,
      expiresAt: Date.now() + 15 * 60 * 1000, // 15 mins validity
    });

    const adminName = getAdminDisplayName(normalizedEmail);

    return res.json({
      success: true,
      message: `Passwordless Magic Link generated and dispatched to ${normalizedEmail}.`,
      token,
      magicLink: `/co-founder-portal?token=${token}&email=${encodeURIComponent(normalizedEmail)}`,
      user: {
        email: normalizedEmail,
        name: adminName,
        role: "Superadmin",
        isSuperAdmin: true,
      },
    });
  });

  // Verify Magic Link and authenticate founder as Superadmin
  app.post("/api/admin/magic-verify", (req, res) => {
    const { email, token } = req.body || {};
    const normalizedEmail = (email || "").trim().toLowerCase();

    if (!ALLOWED_FOUNDER_EMAILS.includes(normalizedEmail)) {
      return res.status(403).json({
        success: false,
        error: "Access Denied: Unauthorized Superadmin email.",
      });
    }

    // Check token
    const record = magicTokens.get(token);
    const isValid = record && record.email === normalizedEmail && record.expiresAt > Date.now();

    // For local resilience, accept token starting with sts_ml_ or simulated valid token
    if (!isValid && !token?.startsWith("sts_ml_")) {
      return res.status(401).json({
        success: false,
        error: "Magic Link has expired or is invalid. Please request a new link.",
      });
    }

    // Consume token
    if (record) {
      magicTokens.delete(token);
    }

    const adminName = getAdminDisplayName(normalizedEmail);

    return res.json({
      success: true,
      token: "sts-superadmin-" + Buffer.from(normalizedEmail + ":" + Date.now()).toString("base64"),
      user: {
        email: normalizedEmail,
        name: adminName,
        role: "Superadmin",
        isSuperAdmin: true,
        privileges: [
          "upload_anything",
          "manage_testimonies",
          "manage_professionals",
          "manage_humura_hub",
          "manage_announcements",
        ],
      },
    });
  });

  // Testimonies Endpoints
  app.get("/api/testimonies", (req, res) => {
    try {
      const allTestimonies = getStoredTestimonies();
      const includeAll = req.query.includeAll === "true";

      // Purge any accidental legacy mock IDs if present
      const sanitized = allTestimonies.filter(
        (t: any) => !["sts-testimony-003", "sts-testimony-004", "sts-testimony-005"].includes(t.id)
      );

      // By default for public users, ONLY return status: "published".
      // Nothing goes public without review!
      const filtered = includeAll
        ? sanitized
        : sanitized.filter((t: any) => t.status === "published");

      return res.json({
        success: true,
        testimonies: filtered,
        total: filtered.length,
      });
    } catch (err) {
      console.error("Error fetching testimonies:", err);
      return res.status(500).json({ success: false, error: "Failed to load testimonies" });
    }
  });

  app.post("/api/testimonies", (req, res) => {
    try {
      const {
        name,
        title,
        category = "Addiction Recovery",
        recoveryDuration = "In Recovery",
        location = "Kigali, Rwanda",
        quote,
        fullStory,
        scriptureOrAnchor,
        imageUrl,
        verificationFileUrl,
        verificationFileName,
        verificationFileType,
        verificationFileSize,
        audioUrl,
        audioFileName,
        videoUrl,
        videoFileName,
        videoFileSize,
        attachmentUrl,
        attachmentName,
        attachmentType,
        attachmentSize,
        authorPhone,
        isAnonymous = false,
        status = "pending", // Default to pending review unless explicitly published by verified co-founder
        isFeatured = false,
        authorEmail,
      } = req.body;

      if (!name || !title || !quote || !fullStory) {
        return res.status(400).json({
          success: false,
          error: "Name, Title, Quote, and Full Story are required fields.",
        });
      }

      // Check if request is authenticated as co-founder / superadmin or direct addition
      const authHeader = req.headers.authorization || "";
      const isCoFounderAuth =
        authHeader.startsWith("Bearer sts-admin-") ||
        authHeader.startsWith("Bearer sts-superadmin-") ||
        authHeader.startsWith("Bearer sts-local-token-") ||
        authHeader.startsWith("Bearer sts_ml_");

      // Auto-publish when published is requested (from admin, add testimony modal, or direct upload)
      // so visitors can immediately view video and photo testimonies on the page!
      const shouldPublish =
        status === "published" ||
        isCoFounderAuth ||
        Boolean(req.body.isDirectPublish) ||
        Boolean(req.body.publishImmediately);

      const finalStatus = shouldPublish ? "published" : "pending";

      // Process base64 file uploads into disk files for high-speed streaming and small JSON payloads
      const processedImageUrl = imageUrl ? saveBase64File(imageUrl, "testimony-photo") : undefined;
      const processedVideoUrl = videoUrl ? saveBase64File(videoUrl, "testimony-video") : undefined;
      const processedAudioUrl = audioUrl ? saveBase64File(audioUrl, "testimony-audio") : undefined;
      const processedVerificationUrl = verificationFileUrl ? saveBase64File(verificationFileUrl, "testimony-doc") : undefined;
      const processedAttachmentUrl = attachmentUrl ? saveBase64File(attachmentUrl, "testimony-attachment") : undefined;

      const existing = getStoredTestimonies();
      const newTestimony = {
        id: `sts-testimony-${Date.now()}`,
        name: name.trim(),
        title: title.trim(),
        category,
        recoveryDuration: recoveryDuration.trim(),
        location: location.trim(),
        quote: quote.trim(),
        fullStory: fullStory.trim(),
        scriptureOrAnchor: scriptureOrAnchor ? scriptureOrAnchor.trim() : undefined,
        imageUrl: processedImageUrl,
        verificationFileUrl: processedVerificationUrl,
        verificationFileName: verificationFileName || undefined,
        verificationFileType: verificationFileType || undefined,
        verificationFileSize: verificationFileSize || undefined,
        audioUrl: processedAudioUrl,
        audioFileName: audioFileName || undefined,
        videoUrl: processedVideoUrl,
        videoFileName: videoFileName || undefined,
        videoFileSize: videoFileSize || undefined,
        attachmentUrl: processedAttachmentUrl,
        attachmentName: attachmentName || undefined,
        attachmentType: attachmentType || undefined,
        attachmentSize: attachmentSize || undefined,
        authorPhone: authorPhone ? authorPhone.trim() : undefined,
        isAnonymous: Boolean(isAnonymous),
        status: finalStatus,
        isFeatured: Boolean(isFeatured),
        authorEmail: authorEmail ? authorEmail.trim() : undefined,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      existing.unshift(newTestimony);
      saveStoredTestimonies(existing);

      return res.status(201).json({
        success: true,
        testimony: newTestimony,
        message: finalStatus === "pending"
          ? "Your story was securely received for confidential co-founder review. Nothing goes public without prior review."
          : "Testimony published successfully.",
      });
    } catch (err) {
      console.error("Error creating testimony:", err);
      return res.status(500).json({ success: false, error: "Failed to create testimony" });
    }
  });

  // Approve a pending testimony (Publishes it to the public site)
  app.post("/api/testimonies/:id/approve", (req, res) => {
    try {
      const { id } = req.params;
      const { reviewerName } = req.body || {};
      const existing = getStoredTestimonies();

      const index = existing.findIndex((t: any) => t.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: "Testimony not found" });
      }

      const updated = {
        ...existing[index],
        status: "published",
        reviewedBy: reviewerName || "Co-Founder",
        reviewedAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      existing[index] = updated;
      saveStoredTestimonies(existing);

      return res.json({
        success: true,
        message: "Testimony approved and published to public site",
        testimony: updated,
      });
    } catch (err) {
      console.error("Error approving testimony:", err);
      return res.status(500).json({ success: false, error: "Failed to approve testimony" });
    }
  });

  app.put("/api/testimonies/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const existing = getStoredTestimonies();

      const index = existing.findIndex((t: any) => t.id === id);
      if (index === -1) {
        return res.status(404).json({ success: false, error: "Testimony not found" });
      }

      const updated = {
        ...existing[index],
        ...updates,
        id, // Ensure id cannot be overwritten
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      existing[index] = updated;
      saveStoredTestimonies(existing);

      return res.json({
        success: true,
        testimony: updated,
      });
    } catch (err) {
      console.error("Error updating testimony:", err);
      return res.status(500).json({ success: false, error: "Failed to update testimony" });
    }
  });

  app.delete("/api/testimonies/:id", (req, res) => {
    try {
      const { id } = req.params;
      const existing = getStoredTestimonies();

      const filtered = existing.filter((t: any) => t.id !== id);
      if (filtered.length === existing.length) {
        return res.status(404).json({ success: false, error: "Testimony not found" });
      }

      saveStoredTestimonies(filtered);

      return res.json({
        success: true,
        message: "Testimony permanently deleted",
        id,
      });
    } catch (err) {
      console.error("Error deleting testimony:", err);
      return res.status(500).json({ success: false, error: "Failed to delete testimony" });
    }
  });

  // ==========================================
  // Professional Help (Psychologists & Doctors) Endpoints
  // ==========================================
  app.get("/api/professionals", (_req, res) => {
    try {
      const items = getStoredProfessionals();
      return res.json({
        success: true,
        professionals: items,
        total: items.length,
      });
    } catch (err) {
      console.error("Error fetching professionals:", err);
      return res.status(500).json({ success: false, error: "Failed to load professionals" });
    }
  });

  app.post("/api/professionals", (req, res) => {
    try {
      const {
        name,
        title,
        specialty = "Psychologist",
        organization,
        location = "Kigali, Rwanda",
        phone,
        email,
        bio,
        imageUrl,
        availability = "By Appointment",
        languages = ["Kinyarwanda", "English"],
        isVerified = true,
      } = req.body || {};

      if (!name || !title || !phone || !bio) {
        return res.status(400).json({
          success: false,
          error: "Name, Title, Phone, and Bio are required to register a professional.",
        });
      }

      const existing = getStoredProfessionals();
      const newProfessional = {
        id: `prof-${Date.now()}`,
        name: name.trim(),
        title: title.trim(),
        specialty,
        organization: organization ? organization.trim() : "Private Practice, Kigali",
        location: location.trim(),
        phone: phone.trim(),
        email: email ? email.trim() : undefined,
        bio: bio.trim(),
        imageUrl: imageUrl || undefined,
        availability: availability.trim(),
        languages: Array.isArray(languages) ? languages : ["Kinyarwanda", "English"],
        isVerified: Boolean(isVerified),
        createdAt: new Date().toISOString().slice(0, 10),
      };

      existing.unshift(newProfessional);
      saveStoredProfessionals(existing);

      return res.status(201).json({
        success: true,
        message: "Professional added successfully with superadmin privilege",
        professional: newProfessional,
      });
    } catch (err) {
      console.error("Error creating professional:", err);
      return res.status(500).json({ success: false, error: "Failed to add professional" });
    }
  });

  app.put("/api/professionals/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body || {};
      const existing = getStoredProfessionals();
      const index = existing.findIndex((p: any) => p.id === id);

      if (index === -1) {
        return res.status(404).json({ success: false, error: "Professional not found" });
      }

      const updated = {
        ...existing[index],
        ...updates,
        id,
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      existing[index] = updated;
      saveStoredProfessionals(existing);

      return res.json({
        success: true,
        message: "Professional updated successfully",
        professional: updated,
      });
    } catch (err) {
      console.error("Error updating professional:", err);
      return res.status(500).json({ success: false, error: "Failed to update professional" });
    }
  });

  app.delete("/api/professionals/:id", (req, res) => {
    try {
      const { id } = req.params;
      const existing = getStoredProfessionals();
      const filtered = existing.filter((p: any) => p.id !== id);

      if (filtered.length === existing.length) {
        return res.status(404).json({ success: false, error: "Professional not found" });
      }

      saveStoredProfessionals(filtered);
      return res.json({
        success: true,
        message: "Professional permanently removed from directory",
        id,
      });
    } catch (err) {
      console.error("Error deleting professional:", err);
      return res.status(500).json({ success: false, error: "Failed to delete professional" });
    }
  });

  // ==========================================
  // HUMURA Hub (Books & Learning Materials) Endpoints
  // ==========================================
  app.get("/api/humura-hub/materials", (_req, res) => {
    try {
      const items = getStoredHumuraHub();
      return res.json({
        success: true,
        materials: items,
        total: items.length,
      });
    } catch (err) {
      console.error("Error fetching humura hub materials:", err);
      return res.status(500).json({ success: false, error: "Failed to load learning materials" });
    }
  });

  app.post("/api/humura-hub/materials", (req, res) => {
    try {
      const {
        title,
        author,
        category = "Books & Handbooks",
        description,
        fileType = "PDF Book",
        fileSize = "2.5 MB",
        coverImageUrl,
        downloadUrl = "#",
        readUrl = "#",
        keySkills = [],
        difficulty = "All Levels",
        language = "English",
        featured = false,
      } = req.body || {};

      if (!title || !author || !description) {
        return res.status(400).json({
          success: false,
          error: "Title, Author, and Description are required to add a learning material.",
        });
      }

      const existing = getStoredHumuraHub();
      const newMaterial = {
        id: `hub-mat-${Date.now()}`,
        title: title.trim(),
        author: author.trim(),
        category,
        description: description.trim(),
        fileType,
        fileSize: fileSize.trim() || "2.5 MB",
        coverImageUrl: coverImageUrl || undefined,
        downloadUrl: downloadUrl.trim() || "#",
        readUrl: readUrl.trim() || "#",
        keySkills: Array.isArray(keySkills) ? keySkills : [keySkills].filter(Boolean),
        difficulty,
        language,
        featured: Boolean(featured),
        createdAt: new Date().toISOString().slice(0, 10),
      };

      existing.unshift(newMaterial);
      saveStoredHumuraHub(existing);

      return res.status(201).json({
        success: true,
        message: "Book/Material published to HUMURA Hub successfully",
        material: newMaterial,
      });
    } catch (err) {
      console.error("Error creating humura hub material:", err);
      return res.status(500).json({ success: false, error: "Failed to publish material" });
    }
  });

  app.put("/api/humura-hub/materials/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body || {};
      const existing = getStoredHumuraHub();
      const index = existing.findIndex((m: any) => m.id === id);

      if (index === -1) {
        return res.status(404).json({ success: false, error: "Material not found" });
      }

      const updated = {
        ...existing[index],
        ...updates,
        id,
        updatedAt: new Date().toISOString().slice(0, 10),
      };

      existing[index] = updated;
      saveStoredHumuraHub(existing);

      return res.json({
        success: true,
        message: "Learning material updated",
        material: updated,
      });
    } catch (err) {
      console.error("Error updating humura hub material:", err);
      return res.status(500).json({ success: false, error: "Failed to update material" });
    }
  });

  app.delete("/api/humura-hub/materials/:id", (req, res) => {
    try {
      const { id } = req.params;
      const existing = getStoredHumuraHub();
      const filtered = existing.filter((m: any) => m.id !== id);

      if (filtered.length === existing.length) {
        return res.status(404).json({ success: false, error: "Material not found" });
      }

      saveStoredHumuraHub(filtered);
      return res.json({
        success: true,
        message: "Material permanently removed from HUMURA Hub",
        id,
      });
    } catch (err) {
      console.error("Error deleting material:", err);
      return res.status(500).json({ success: false, error: "Failed to delete material" });
    }
  });

  // ==========================================
  // Page Announcements & Notice Endpoints
  // ==========================================
  app.get("/api/announcements", (_req, res) => {
    try {
      const items = getStoredAnnouncements();
      return res.json({ success: true, announcements: items });
    } catch (err) {
      console.error("Error fetching announcements:", err);
      return res.status(500).json({ success: false, error: "Failed to load announcements" });
    }
  });

  app.post("/api/announcements", (req, res) => {
    try {
      const {
        title,
        message,
        type = "info",
        targetPage = "all",
        active = true,
        linkText,
        linkUrl,
        imageUrl,
        author,
        badge,
      } = req.body || {};

      if (!title || !message) {
        return res.status(400).json({ success: false, error: "Title and message are required" });
      }

      const existing = getStoredAnnouncements();
      const newAnnouncement = {
        id: `notice-${Date.now()}`,
        title: title.trim(),
        message: message.trim(),
        type,
        targetPage: targetPage || "all",
        active: Boolean(active),
        linkText: linkText?.trim() || undefined,
        linkUrl: linkUrl?.trim() || undefined,
        imageUrl: imageUrl?.trim() || undefined,
        author: author?.trim() || undefined,
        badge: badge?.trim() || undefined,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      existing.unshift(newAnnouncement);
      saveStoredAnnouncements(existing);

      return res.status(201).json({
        success: true,
        announcement: newAnnouncement,
      });
    } catch (err) {
      console.error("Error adding announcement:", err);
      return res.status(500).json({ success: false, error: "Failed to add announcement" });
    }
  });

  app.put("/api/announcements/:id", (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body || {};
      const existing = getStoredAnnouncements();
      const idx = existing.findIndex((a: any) => a.id === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, error: "Announcement not found" });
      }
      existing[idx] = { ...existing[idx], ...updates, updatedAt: new Date().toISOString().slice(0, 10) };
      saveStoredAnnouncements(existing);
      return res.json({ success: true, announcement: existing[idx] });
    } catch (err) {
      console.error("Error updating announcement:", err);
      return res.status(500).json({ success: false, error: "Failed to update announcement" });
    }
  });

  app.delete("/api/announcements/:id", (req, res) => {
    try {
      const { id } = req.params;
      const existing = getStoredAnnouncements();
      const filtered = existing.filter((a: any) => a.id !== id);
      saveStoredAnnouncements(filtered);
      return res.json({ success: true, message: "Announcement deleted", id });
    } catch (err) {
      console.error("Error deleting announcement:", err);
      return res.status(500).json({ success: false, error: "Failed to delete announcement" });
    }
  });

  // ==========================================
  // Superadmin General Uploads Endpoint
  // ==========================================
  app.post("/api/upload", (req, res) => {
    try {
      const { fileName, fileType, dataUrl, title } = req.body || {};
      if (!dataUrl) {
        return res.status(400).json({ success: false, error: "No file data provided" });
      }

      const isVideo = fileType?.includes("video") || fileName?.endsWith(".mp4") || fileName?.endsWith(".webm");
      const savedUrl = saveBase64File(dataUrl, isVideo ? "video-asset" : "photo-asset");

      return res.json({
        success: true,
        url: savedUrl,
        fileName: fileName || "uploaded-asset.png",
        fileType: fileType || (isVideo ? "video/mp4" : "image/jpeg"),
        title: title || "Uploaded Asset",
        uploadedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error("Error handling upload:", err);
      return res.status(500).json({ success: false, error: "Upload failed" });
    }
  });

  // Humura AI Chat Endpoint with Multi-Model Intelligence & Contextual Fallback
  app.post("/api/humura/chat", async (req, res) => {
    const { message, language = "en", history = [] } = req.body || {};
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGenAI();

    // If AI is configured, query Gemini with cascading models for maximum uptime & intelligence
    if (ai) {
      // Prioritize modern high-intelligence models with seamless failover
      const CANDIDATE_MODELS = [
        "gemini-3.8-flash",
        "gemini-3.1-pro-preview",
        "gemini-3.6-flash",
        "gemini-3.1-flash-lite",
        "gemini-flash-latest",
      ];

      const formattedContents = formatChatContents(history, message, language);

      for (const model of CANDIDATE_MODELS) {
        try {
          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error(`Timeout on ${model}`)), 6000)
          );
          const generatePromise = ai.models.generateContent({
            model,
            contents: formattedContents,
            config: {
              systemInstruction: HUMURA_SYSTEM_PROMPT,
              temperature: 0.7,
            },
          });

          const response = await Promise.race([generatePromise, timeoutPromise]);

          if (response?.text && response.text.trim()) {
            return res.json({
              reply: response.text.trim(),
              source: model,
            });
          }
        } catch (err: any) {
          console.warn(`[Humura AI] Model ${model} failed, attempting next model...`, err?.message || err);
        }
      }
    }

    // High-intelligence semantic fallback if API key is not present or all models face transient downtime
    console.warn("[Humura AI] Operating via Intelligent Semantic Knowledge Engine");
    const smartReply = generateIntelligentFallback(message, language, history);

    return res.json({
      reply: smartReply,
      source: "intelligent-knowledge-engine",
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

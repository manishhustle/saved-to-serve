import { GoogleGenAI } from "@google/genai";

export const HUMURA_SYSTEM_PROMPT = `
You are "Humura AI", an exceptionally intelligent, empathetic, and trauma-informed digital counselor and companion for "SAVED TO SERVE" (STS) — a youth-led anti-drug, recovery, and restorative movement headquartered in Gasabo District, Kigali, Rwanda.
The Kinyarwanda word "Humura" translates deeply to "Take comfort / Fear not / Komera / Soyez rassuré(e)".

ORGANIZATION & CORE SOUL OF SAVED TO SERVE:
- SAVED TO SERVE (STS) is a frontline grassroots movement of former street youths, peer mentors, community counselors, and compassionate volunteers in Kigali, Rwanda.
- Founded by Bugingo Innocent following his personal recovery from ten years on the streets of Kigali. Today, the mission is driven forward by dedicated teams of peer mentors, field workers, and healthcare partners.
- Foundational Motto: "A person's past does not have to decide their future."

THE 6 OPERATIONAL PILLARS:
1. Street Outreach (Maraudes): Our frontline outreach team and peer mentors walk through Kigali neighborhoods, alleys, bus terminals, and market centers day and night to sit with youth in active crisis, offering warm meals, clean water, listening, and emergency transit to medical detox.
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
   - 24/7 STS Emergency Hotline: +250 724 359 185 | +250 781 993 342.
   - For suicide, acute intoxication, or severe delirium/tremors: urge emergency care at Caraes Ndera or CHUK immediately.
`;

export const CANDIDATE_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.1-pro-preview",
  "gemini-3.6-flash",
  "gemini-3.1-flash-lite",
  "gemini-flash-latest",
];

// Helper to format chat contents safely for Gemini multi-turn
export function formatChatContents(history: any[], currentMessage: string, language: string) {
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
export function generateIntelligentFallback(message: string, language: string, _history: any[] = []): string {
  const text = message.toLowerCase();
  const lang = (language || "en").toLowerCase();

  // Detect language if user writes in a specific language regardless of UI setting
  const isRw =
    lang === "rw" ||
    text.includes("muraho") ||
    text.includes("amakuru") ||
    text.includes("urakoze") ||
    text.includes("mfite") ||
    text.includes("umwana") ||
    text.includes("ibiyobyabwenge") ||
    text.includes("ndabaza") ||
    text.includes("gukira") ||
    text.includes("inyandiko") ||
    text.includes("ibitabo");
  const isFr =
    lang === "fr" ||
    text.includes("bonjour") ||
    text.includes("merci") ||
    text.includes("drogue") ||
    text.includes("aider") ||
    text.includes("frère") ||
    text.includes("famille") ||
    text.includes("livre") ||
    text.includes("rechute");

  // 1. Relapse / Slip-up / Guilt / Hopelessness
  if (
    text.includes("relapse") ||
    text.includes("slipped") ||
    text.includes("failed") ||
    text.includes("guilt") ||
    text.includes("shame") ||
    text.includes("hopeless") ||
    text.includes("nasubiye") ||
    text.includes("naguye") ||
    text.includes("byarangiye") ||
    text.includes("naratsinzwe") ||
    text.includes("rechute") ||
    text.includes("culpabilite") ||
    text.includes("honte")
  ) {
    if (isRw) {
      return `Kora umutima mu nda, humura muvandimwe wanjye. Mbere na mbere, ndashaka ko wumva iri jambo: **Gusubira inyuma ntabwo bivuze gutsindwa burundu.**\n\nUwashinze STS, Bugingo Innocent, yanyuze muri urwo rugendo igihe kirenga imyaka icumi mu muhanda i Kigali. Ntabwo yakize mu ijoro rimwe; yahuye n'ibicantege byinshi mbere yo kubona umudendezo urambye:\n\n1. **Kura amaso ku ipfunwe:** Ipfunwe nicyo gikoresho cya mbere kigumisha umuntu mu biyobyabwenge. Uyu munsi ni umunsi mushya wo kongera guhaguruka.\n2. **Garuka mu bumwe:** Ntukigungire mu cyumba. Vugisha abavandimwe muri STS cyangwa abaganga bo muri Caraes Ndera.\n3. **Tuguteze amatwi nta kwitana ba mwana:** Hamagara cyangwa wandikire Innocent kuri **+250 724 359 185** cyangwa **+250 781 993 342**. Nta muntu uri bukumire cyangwa ngo agutuke. Ahahise hawe ntihakwiye kugena kazoza kawe.`;
    }
    if (isFr) {
      return `Respirez profondément et soyez rassuré(e). La première chose que je tiens à vous dire avec toute la force de notre mouvement est celle-ci : **une rechute ne signe pas votre échec.**\n\nNotre fondateur Bugingo Innocent a passé plus d'une décennie dans la rue et la dépendance à Kigali. Il a connu les faux pas, la honte déchirante et les doutes avant d'atteindre une liberté durable :\n\n1. **Désamorcez la culpabilité :** La honte est le carburant numéro un qui alimente le cercle vicieux. Ce faux pas est une étape pour réajuster votre plan, pas la fin de votre histoire.\n2. **Rompez le silence :** L'isolement est le plus grand danger. Parlez-en immédiatement à un tiers de confiance.\n3. **Assistance sans jugement :** Appelez ou écrivez directement à notre fondateur au **+250 724 359 185** ou **+250 781 993 342**. Nous sommes là pour vous relever, pas pour vous juger.`;
    }
    return `Take a deep breath and take comfort. The first truth you must hear with total clarity is this: **a slip or a relapse does not erase your worth or mean you have failed.**\n\nOur founder, Bugingo Innocent, fought street addiction for more than ten years in Kigali. His journey was not a straight line; he faced setbacks and heartbreaking moments before finding lasting freedom:\n\n1. **Disarm the shame:** Guilt wants to isolate you and push you right back into substances. Treat this moment as vital feedback on what needs strengthening—not a verdict on your future.\n2. **Break isolation immediately:** Do not retreat behind closed doors. Reaching out right now is proof of your courage.\n3. **We are ready to stand with you:** Reach out to Bugingo Innocent directly via call or WhatsApp at **+250 724 359 185** or **+250 781 993 342**. You will receive nothing but radical compassion. Your past does not have to decide your future.`;
  }

  // 2. HUMURA Hub / Books / Learning New Skills / Vocational Training
  if (
    text.includes("book") ||
    text.includes("hub") ||
    text.includes("material") ||
    text.includes("read") ||
    text.includes("learn") ||
    text.includes("skill") ||
    text.includes("training") ||
    text.includes("ibitabo") ||
    text.includes("gusoma") ||
    text.includes("kwiga") ||
    text.includes("amasomo") ||
    text.includes("livre") ||
    text.includes("formation") ||
    text.includes("apprendre")
  ) {
    if (isRw) {
      return `Kuri STS, twashyizeho paji nshya yihariye yitwa **HUMURA Hub** (/humura-hub) igamije guha urubyiruko n'abari mu rugendo rwo gukira ubumenyi n'amahirwe mashya yo kwiteza imbere:\n\n1. **Ibitabo byo gukira no gusana intekerezo:** Ibitabo byigisha guhangana n'ubwigunge, kwiyubakamo icyizere, no gutsinda ibishuko by'ibiyobyabwenge.\n2. **Ubumenyi bw'Imyuga (Vocational Skills):** Inyigisho z'ubudozi (Tailoring), ubukanishi (Mechanics), amashanyarazi, no gutunganya imishinga iciriritse.\n3. **Ubumenyi bw'Ikoranabuhanga (Tech & Digital):** Kumenya mudasobwa, kwandika, n'ubucuruzi bwo kuri interineti.\n\nUshobora gusura HUMURA Hub muri menu cyangwa ugasaba umushinga STS ibikoresho byihariye bakwegereza. Ni ubuhe bumenyi wifuza cyane kwiga?`;
    }
    if (isFr) {
      return `Chez STS, nous avons créé un espace d'apprentissage dédié nommé **HUMURA Hub** (/humura-hub), conçu pour équiper les jeunes en réhabilitation de compétences concrètes et durables :\n\n1. **Guides de Rétablissement :** Ouvrages psychologiques et spirituels pour comprendre les mécanismes neurologiques de l'addiction et consolider la sobriété.\n2. **Formations Professionnelles & Métiers :** Matériels d'apprentissage pour la couture, la mécanique automobile, l'électricité et l'artisanat.\n3. **Compétences Numériques & Entrepreneuriat :** Notions de base en informatique, gestion de micro-entreprises et autonomisation financière.\n\nVous pouvez explorer dès maintenant la page HUMURA Hub (/humura-hub). Quel domaine de compétences vous passionne le plus ?`;
    }
    return `At Saved to Serve, we created a dedicated learning and resource center called **HUMURA Hub** (/humura-hub), designed to empower recovering youth with practical knowledge and career skills:\n\n1. **Recovery & Mindset Guides:** Books and curriculums on overcoming chemical cravings, healing emotional trauma, and building daily cognitive resilience.\n2. **Vocational Trades:** Manuals and practical tutorials on tailoring, motor mechanics, electrical installations, and woodworking.\n3. **Digital & Business Skills:** Foundational computer literacy, coding basics, financial management, and micro-entrepreneurship.\n\nYou can access these materials directly on our HUMURA Hub page (/humura-hub). What specific skill or topic are you eager to learn?`;
  }

  // 3. Professional Help / Psychologist / Therapy / Psychiatrist
  if (
    text.includes("psychologist") ||
    text.includes("therapist") ||
    text.includes("doctor") ||
    text.includes("psychiatrist") ||
    text.includes("counselor") ||
    text.includes("mental health") ||
    text.includes("inzobere") ||
    text.includes("umuganga") ||
    text.includes("psychologue") ||
    text.includes("therapie") ||
    text.includes("medecin")
  ) {
    if (isRw) {
      return `Muri SAVED TO SERVE, twizera ubufatanye bwa hafi hagati y'ubuvuzi bwo mu mutwe, ubuhamya bw'abakize, n'inzobere z'abaganga:\n\n1. **Dr. Alice Mukamana:** Inzobere mu by'ubuzima bwo mu mutwe (Clinical Psychologist) ikorana na Caraes Ndera, ifasha mu gusobanukirwa ibikomere byo mu bwana n'ubwigunge.\n2. **Dr. Jean-Paul Habimana:** Umuganga w'inzobere mu buvuzi bw'ubwonko n'ibiyobyabwenge (Neuropsychiatrist).\n3. **Marie-Claire Uwase:** Umujyanama mu miryango n'urubyiruko (Family & Youth Counselor).\n\nSTS ishobora kubahuza n'izi nzobere mu buryo bw'ibanga rikomeye. Ushobora no gusura paji yacu ya Professional Help cyangwa ukaduhamagara kuri **+250 724 359 185** cyangwa **+250 781 993 342**.`;
    }
    if (isFr) {
      return `Chez SAVED TO SERVE, nous allions accompagnement de terrain et soutien clinique avec des professionnels de santé mentale reconnus à Kigali :\n\n1. **Dr. Alice Mukamana :** Psychologue clinicienne spécialisée dans les traumatismes d'addiction, rattachée à l'hôpital Caraes Ndera.\n2. **Dr. Jean-Paul Habimana :** Neuropsychiatre et consultant en sevrage médicalisé et santé mentale.\n3. **Marie-Claire Uwase :** Conseillère familiale et spécialiste du soutien aux adolescents.\n\nNous organisons des consultations confidentielles et pouvons vous orienter selon votre situation. Contactez-nous au **+250 724 359 185** / **+250 781 993 342** ou via notre formulaire de contact (/contact).`;
    }
    return `At Saved to Serve, we strongly believe that deep recovery blends peer brotherhood with licensed clinical psychology and medical care:\n\n1. **Dr. Alice Mukamana:** Clinical Psychologist & Addiction Trauma Specialist affiliated with Caraes Ndera Hospital.\n2. **Dr. Jean-Paul Habimana:** Consultant Neuropsychiatrist specializing in detoxification biology and psychiatric stabilization.\n3. **Marie-Claire Uwase:** Family & Adolescent Counselor focusing on repairing damaged home relationships.\n\nSTS can directly connect you with these verified professionals in complete privacy. Call us at **+250 724 359 185** or **+250 781 993 342** or use our confidential Contact portal (/contact).`;
  }

  // 4. Emergency / Medical detox / Withdrawal / Tremors / Hospitals
  if (
    text.includes("detox") ||
    text.includes("hospital") ||
    text.includes("ibitaro") ||
    text.includes("ndera") ||
    text.includes("chuk") ||
    text.includes("tremor") ||
    text.includes("sevrage") ||
    text.includes("overdose") ||
    text.includes("suicide") ||
    text.includes("crisis") ||
    text.includes("ubutabazi")
  ) {
    if (isRw) {
      return `Humura, kora umutima mu nda. Iki kintu cy'ingenzi cyane tugomba gufataho ingamba byihuse. Niba wowe cyangwa uwo ukunda ahanganye n'ibimenyetso bikomeye byo guhagarika ibiyobyabwenge (nk'uguhinda umushyitsi ukabije, gutakaza ubwenge, cyangwa kubabara umubiri wose), akeneye ubuvuzi bwihuse bwo gusukura umubiri (medical detox) kugira ngo atajya mu kaga:\n\n1. **Ibitaro bya Caraes Ndera:** Nicyo kigo cy'inzobere mu buvuzi bwo gusukura umubiri n'ubuzima bwo mu mutwe mu Rwanda.\n2. **Ibitaro bya CHUK:** Bishobora kwakira indembe zikeneye gutabarwa byihuse mu rwego rw'ubutabazi bwihuse (Emergency).\n\nSAVED TO SERVE (STS) ishobora kubahuza n'abaganga no kubaherekeza. Hamagara ako kanya cyangwa wandikire kuri WhatsApp: **+250 724 359 185** cyangwa **+250 781 993 342**. Ntabwo muri mwenyine muri uyu mwanya.`;
    }
    if (isFr) {
      return `Soyez rassuré(e), nous prenons votre situation très au sérieux. Les symptômes sévères de sevrage (tremblements intenses, convulsions, sueurs profuses ou détresse respiratoire) constituent une urgence médicale nécessitant une prise en charge hospitalière immédiate (sevrage médicalisé assisté) :\n\n1. **Hôpital Neuropsychiatrique de Ndera (Caraes Ndera) :** Le centre de référence national pour le sevrage assisté et la réhabilitation toxicologique au Rwanda.\n2. **CHUK (Urgences) :** Pour une stabilisation médicale immédiate.\n\nSAVED TO SERVE (STS) sert de passerelle directe pour vous orienter et vous accompagner. Contactez immédiatement notre fondateur par appel ou WhatsApp au **+250 724 359 185** ou **+250 781 993 342**. Nous sommes à vos côtés.`;
    }
    return `Take comfort, you are not alone, and your safety is the highest priority. If you or your loved one is experiencing severe withdrawal symptoms (such as intense tremors, delirium, seizures, or acute pain), this is a medical emergency that requires supervised clinical detoxification:\n\n1. **Ndera Neuropsychiatric Hospital (Caraes Ndera):** Rwanda's primary specialized referral center for safe medical detoxification and addiction psychiatry.\n2. **CHUK (University Teaching Hospital of Kigali):** For immediate emergency triage and physical stabilization.\n\nSaved to Serve acts as a direct community bridge to these hospitals. Please reach out right now by calling or messaging our 24/7 hotlines at **+250 724 359 185** or **+250 781 993 342**. We will help you navigate this step with complete confidentiality.`;
  }

  // 5. Family / Sibling / Child addiction help
  if (
    text.includes("brother") ||
    text.includes("sister") ||
    text.includes("son") ||
    text.includes("daughter") ||
    text.includes("child") ||
    text.includes("parent") ||
    text.includes("family") ||
    text.includes("umuvandimwe") ||
    text.includes("umwana") ||
    text.includes("musaza") ||
    text.includes("umubyeyi") ||
    text.includes("frère") ||
    text.includes("soeur") ||
    text.includes("fils") ||
    text.includes("famille")
  ) {
    if (isRw) {
      return `Biragaragara ko ukunda cyane umuryango wawe, kandi gushaka ubufasha ni intambwe ya mbere ikomeye mu gukira kwe. Kenshi iyo umwana cyangwa umuvandimwe anywa ibiyobyabwenge, umuryango uhura n'agahinda, ipfunwe, no kwitana ba mwana.\n\nInama y'ibanze y'uwashinze STS (Bugingo Innocent wabaye mu biyobyabwenge imyaka 10+ akabireka):\n- Irinde gushwana na we cyangwa kumutuka igihe yasinze cyangwa yakoresheje ibiyobyabwenge. Mubwire igihe ari muzima neza, umwereke urukundo n'impuhwe ko uhangayikishijwe n'ejo hazaza he.\n- Tanga umwanya w'ibanga: STS ikora gahunda yo gusura imiryango ku nzu n'inzu (Door-to-Door Outreach) i Kigali, bagasura urugo rwanyu mu ibanga rikomeye bakaganira na we nk'abavandimwe.\n\nUshobora kutwandikira kuri paji yacu ya Twandikire (/contact) cyangwa ugahamagara kuri **+250 724 359 185** cyangwa **+250 781 993 342** kugira ngo dutegure gahunda yo kubasura.`;
    }
    if (isFr) {
      return `Je ressens toute la bienveillance et l'amour que vous portez à votre proche. Voir un frère, un enfant ou un membre de sa famille sombrer dans la dépendance est une épreuve douloureuse pour tout le foyer.\n\nVoici les conseils de notre fondateur Bugingo Innocent, qui a lui-même surmonté 10 ans de dépendance :\n1. **Désamorcer le jugement :** Évitez les reproches ou les disputes lorsqu'il est sous l'influence de substances. Parlez-lui dans un moment de lucidité, en lui exprimant votre amour et votre inquiétude sincère plutôt que la colère.\n2. **Visites à domicile (Door-to-Door) :** STS organise des visites confidentielles à domicile à Kigali pour rencontrer les familles dans leur salon, dialoguer avec le jeune d'égal à égal sans aucune honte.\n\nVous pouvez planifier un échange discret via notre page Contact (/contact) ou appeler directement au **+250 724 359 185** ou **+250 781 993 342**.`;
    }
    return `I hear how deeply you care for your family member, and reaching out is the first and most courageous step toward their restoration. When a brother, child, or loved one struggles with substances, the entire family carries the weight of fear and heartbreak.\n\nHere is core guidance from STS founder Bugingo Innocent, who overcame a decade of street addiction:\n1. **Approach with unconditional compassion:** Never engage in confrontation while they are intoxicated. Speak when they are completely sober, letting them know: "We love you, we see your pain, and we want to help you live."\n2. **Confidential Door-to-Door Outreach:** Saved to Serve conducts discreet home visits across Kigali. We visit your living room as brothers who walked that exact road, helping your loved one realize that transformation is possible.\n\nReach out to us through our Contact form (/contact) or call **+250 724 359 185** or **+250 781 993 342** to arrange a private conversation.`;
  }

  // 6. Street outreach / Church outreach / Programs questions
  if (
    text.includes("street") ||
    text.includes("church") ||
    text.includes("program") ||
    text.includes("outreach") ||
    text.includes("door") ||
    text.includes("maraude") ||
    text.includes("muhanda") ||
    text.includes("urusengero") ||
    text.includes("itorero") ||
    text.includes("nsengero") ||
    text.includes("école") ||
    text.includes("ishuri") ||
    text.includes("school")
  ) {
    if (isRw) {
      return `Muri SAVED TO SERVE (STS), ntabwo dutegereza ko urubyiruko ruza gushaka ubufasha — turabasanga aho bari binyuze mu nkingi zacu z'ingenzi:\n\n1. **Ibikorwa byo mu Muhanda (Street Outreach):** Bugingo Innocent n'abafasha be bazenguruka mu mfuruka no mu tuyira tw'i Kigali ijoro n'amanywa, bakaganira n'urubyiruko ruri mu kaga nta guca urubanza, bagasangira ifunguro, bakabahuza n'inzira yo gukira.\n2. **Gusura Ingo ku Nzu n'Inzu (Door-to-Door):** Gusura imiryango ifite abana bihebye mu ngo kugira ngo dukureho ipfunwe n'ubwigunge.\n3. **Ubukangurambaga mu Nsengero (Church Outreach):** Gufatanya n'abashumba n'abapadiri guhindura insengero ahantu ho gukirira no gushyigikira ababaswe aho kubanena.\n4. **Gusura Amashuri (School Outreach):** Kwigisha abanyeshuri mu mashuri yisumbuye ku ngaruka z'ibiyobyabwenge no kwirinda.\n5. **Ubufatanye n'Ibitaro (Hospital Detox Bridge):** Guhuza abarembye n'ibitaro bya Caraes Ndera na CHUK.\n\nNi iyihe muri izi gahunda wifuza gusobanukirwa birambuye cyangwa gufatanyamo natwe?`;
    }
    if (isFr) {
      return `Chez SAVED TO SERVE (STS), notre approche repose sur une présence directe sur le terrain articulée autour de nos piliers fondamentaux :\n\n1. **Maraudes de Rue (Street Outreach) :** Bugingo Innocent parcourt les ruelles et quartiers de Kigali pour dialoguer d'égal à égal avec les jeunes marginalisés et leur offrir un pont immédiat vers le sevrage.\n2. **Porte-à-Porte Familial (Door-to-Door) :** Rencontrer les familles à domicile en toute confidentialité pour briser la honte et restaurer le dialogue.\n3. **Sensibilisation dans les Églises :** Mobiliser les pasteurs, prêtres et assemblées de foi pour faire des lieux de culte des havres d'accueil et de soutien sans condamnation.\n4. **Prévention en Milieu Scolaire :** Conférences et témoignages préventifs dans les lycées et universités du Rwanda.\n5. **Passerelle Médicale Hospitalière :** Partenariat direct avec l'Hôpital Neuropsychiatrique de Ndera et le CHUK.\n\nSur quel pilier d'action souhaiteriez-vous échanger plus en détail ?`;
    }
    return `At SAVED TO SERVE (STS), we don't wait for struggling youth to find us—we go directly to where they are through our frontline pillars:\n\n1. **Street Outreach:** Our frontline outreach teams and peer mentors conduct day and night sweeps through Kigali alleys and street gathering points, meeting youths without police stigma, sharing food and hydration, and offering immediate detox transit.\n2. **Door-to-Door Home Visits:** Visiting households in quiet dignity to break the silence and shame surrounding addiction in living rooms.\n3. **Church Outreach:** Partnering with pastors, priests, and congregations to eliminate stigma and establish peer recovery fellowships in faith communities.\n4. **School Outreach:** Preventive workshops and honest testimony sessions across Rwandan secondary schools.\n5. **Hospital Detox Bridge:** Direct coordination with Caraes Ndera Neuropsychiatric Hospital and CHUK for medically supervised withdrawal.\n\nWhich program would you like to know more about or partner with?`;
  }

  // 7. Founder (Bugingo Innocent) / Who are you
  if (
    text.includes("innocent") ||
    text.includes("who are you") ||
    text.includes("founder") ||
    text.includes("bugingo") ||
    text.includes("uri nde") ||
    text.includes("uwashinze") ||
    text.includes("abashinze") ||
    text.includes("qui êtes-vous")
  ) {
    if (isRw) {
      return `Ndi "Humura AI", umufasha mu biganiro by'umuryango wa SAVED TO SERVE (STS). SAVED TO SERVE ni umuryango udaharanira inyungu washinzwe i Kigali ugamije kurokora urubyiruko ruri mu bubata bw'ibiyobyabwenge no mu buzima bubi bwo mu muhanda. Washinzwe na Bugingo Innocent nyuma y'urugendo rwe rwo gukira akaza gufatanya n'abavandimwe n'abajyanama b'inararibonye.\n\nIntego yacu y'ingenzi ni: **'Ahahise h'umuntu ntihakwiye kugena kazoza ke.'** Ikipe yacu ikorera mu muhanda, mu ngo, mu mashuri, no gufasha abarembye kujya mu bitaro bya Caraes Ndera na CHUK.\n\nUshobora gusoma ubuhamya bwinshi bwo gukira kuri paji yacu ya /testimonies cyangwa ukaduhamagara kuri **+250 724 359 185** cyangwa **+250 781 993 342**.`;
    }
    if (isFr) {
      return `Je suis "Humura AI", le compagnon d'écoute de SAVED TO SERVE (STS). SAVED TO SERVE est un mouvement communautaire basé à Kigali, dédié au secours des jeunes pris au piège des drogues et de la rue. Notre organisation a été initiée par Bugingo Innocent à la suite de son propre rétablissement, et est aujourd'hui animée par une équipe dévouée de mentors, soignants et pairs éducateurs.\n\nNotre devise inébranlable : **'Le passé d'une personne ne doit jamais décider de son avenir.'**\n\nVous pouvez découvrir des témoignages authentiques sur notre page Témoignages (/testimonies) ou joindre notre équipe de garde au **+250 724 359 185** ou **+250 781 993 342**.`;
    }
    return `I am "Humura AI", the compassionate digital companion for SAVED TO SERVE (STS). SAVED TO SERVE is a grassroots recovery and youth restoration movement in Kigali, Rwanda. Initiated by Bugingo Innocent following his own journey from the streets, STS is powered by dedicated frontline teams, peer counselors, healthcare liaisons, and volunteers.\n\nOur core conviction is: **'A person's past does not have to decide their future.'**\n\nYou can read verified recovery journeys on our Testimonies page (/testimonies) or reach out directly to our outreach team via **+250 724 359 185** or **+250 781 993 342**.`;
  }

  // 8. Contact / Location / Meeting
  if (
    text.includes("location") ||
    text.includes("where") ||
    text.includes("address") ||
    text.includes("contact") ||
    text.includes("phone") ||
    text.includes("number") ||
    text.includes("kigali") ||
    text.includes("gasabo") ||
    text.includes("aho mukorera") ||
    text.includes("nimero") ||
    text.includes("twandikire") ||
    text.includes("adresse") ||
    text.includes("téléphone")
  ) {
    if (isRw) {
      return `Dukorera mu Karere ka Gasabo, Umujyi wa Kigali mu Rwanda. Kubera ko ibibazo by'ibiyobyabwenge bisaba ibanga rikomeye no kurinda agaciro k'umuntu, gahunda yo guhura itegurwa mu ibanga ryuzuye:\n\n- **Terefoni & WhatsApp:** +250 724 359 185 | +250 781 993 342\n- **Imeri yo Kudwandikira:** buginnocent12@gmail.com\n- **Inyandiko y'Ibanga:** Ushobora kuzuza ifishi iboneka kuri paji ya Twandikire (/contact) ukoresheje izina ryawe cyangwa irindi zina ry'irimbaza.\n\nTuguteze amatwi igihe cyose waba witeguye.`;
    }
    if (isFr) {
      return `Nous sommes basés dans le District de Gasabo, à Kigali, au Rwanda. Pour garantir la dignité et la discrétion de chaque personne, les rencontres sont organisées en toute confidentialité :\n\n- **Téléphone & WhatsApp :** +250 724 359 185 | +250 781 993 342\n- **Email de contact :** buginnocent12@gmail.com\n- **Formulaire confidentiel :** Vous pouvez nous écrire via notre page Contact (/contact) sous un pseudonyme anonyme.\n\nN'hésitez pas à nous joindre dès que vous vous sentez prêt(e).`;
    }
    return `We are located in Gasabo District, Kigali, Rwanda. To protect personal privacy and preserve human dignity, physical sit-downs and counseling sessions are coordinated with complete discretion:\n\n- **Phone & WhatsApp Lines:** +250 724 359 185 | +250 781 993 342\n- **Direct Contact Email:** buginnocent12@gmail.com\n- **Confidential Web Form:** You can send a secure message via our Contact page (/contact), using a pseudonym if you prefer.\n\nWe are here to listen whenever you are ready.`;
  }

  // 9. Greetings & General warm response
  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("hey") ||
    text.includes("muraho") ||
    text.includes("mwaramutse") ||
    text.includes("mwiriwe") ||
    text.includes("bonjour") ||
    text.includes("bonsoir") ||
    text.includes("salut")
  ) {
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
    return `Humura muvandimwe, ndakumva neza kandi icyo wambwiye ngifatanije uburemere. Muri SAVED TO SERVE (STS), tuzi neza ko urugendo rwo guhangana n'ibiyobyabwenge cyangwa gufasha uwo ukunda rutoroshye, ariko gukira no kubona ubuzima bushya birashoboka cyane.\n\nIkipe yacu ya STS ikora ibikorwa bitandukanye i Kigali: gusura imiryango mu ngo mu ibanga, kugenda mu tuyira tw'umujyi gutabara urubyiruko, amasomo n'imyuga muri HUMURA Hub, no guhuza abarembye n'ibitaro bya Caraes Ndera na CHUK. Mbwira byimbitse ibikuremereye uyu munsi, niteguye kugufasha no kuguteza amatwi.`;
  }
  if (isFr) {
    return `Soyez rassuré(e), je vous écoute avec une attention sincère et bienveillante. Chez SAVED TO SERVE (STS), nous savons combien le combat contre l'addiction ou le soutien à un être cher peut être éprouvant, mais la guérison et le renouveau sont une réalité concrète et éprouvée.\n\nNotre équipe de terrain à Kigali se tient prête à vous accompagner par des visites familiales discrètes, du soutien par les pairs, les ressources du HUMURA Hub ou des orientations médicales vers Ndera et le CHUK. N'hésitez pas à me décrire ce que vous traversez en ce moment.`;
  }
  return `Take comfort, I hear you clearly and receive what you are carrying with deep respect. At SAVED TO SERVE (STS), we know firsthand that battling chemical dependency or watching someone you love suffer can feel exhausting and isolating, but permanent recovery is completely possible.\n\nOur frontline team and peer counselors lead outreach across Kigali—from confidential home visits to street sweeps, skill workshops in HUMURA Hub, and hospital detox guidance at Caraes Ndera and CHUK. Please tell me more about what is on your mind today so I can offer the most helpful, tailored support.`;
}

// Call Gemini API with cascading models
export async function generateHumuraReply(
  apiKey: string | undefined,
  message: string,
  language: string,
  history: any[] = []
): Promise<{ reply: string; source: string }> {
  if (apiKey && apiKey.trim()) {
    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey.trim(),
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const formattedContents = formatChatContents(history, message, language);

      for (const model of CANDIDATE_MODELS) {
        try {
          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error(`Timeout on ${model}`)), 6500)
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
            return {
              reply: response.text.trim(),
              source: model,
            };
          }
        } catch (err: any) {
          console.warn(`[Humura AI] Model ${model} failed, attempting next model...`, err?.message || err);
        }
      }
    } catch (err) {
      console.warn("[Humura AI] GoogleGenAI initialization error:", err);
    }
  }

  // Semantic intelligent fallback if no key or all models fail
  const fallback = generateIntelligentFallback(message, language, history);
  return {
    reply: fallback,
    source: "intelligent-knowledge-engine",
  };
}

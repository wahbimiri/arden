export const LANGS = ["fr", "en", "ar"] as const;

export type Lang = (typeof LANGS)[number];

export type Line = {
  from: "client" | "desk";
  text: string;
};

type Step = { title: string; body: string };
type QA = { q: string; a: string };

export const brand = "Arden";

// prototype: confirm the price, the trial, and the founder line before launch.
// When Stripe ships, the CTA swaps from WhatsApp to checkout; the price stays here.

export type Copy = {
  line1: string;
  line2: string;
  intro: [string, string, string];
  open: string;
  storyBad: string;
  storyGood: string;
  storyMiss: [string, string, string];
  storyBook: [string, string, string];
  sub: string;
  pilot: string;
  afterHours: string;
  types: [string, string, string, string, string];
  team: string;
  cta: string;
  ctaNote: string;
  example: string;
  you: string;
  agent: string;
  desk: string;
  client: string;
  groupTitle: string;
  groupHeader: string;
  groupOwner: string;
  groupAgent: string;
  calendarTitle: string;
  firstDay: [Step, Step, Step];
  whatIfTitle: string;
  whatIf: [QA, QA, QA, QA];
  rules: [string, string, string, string, string];
  safetyTitle: string;
  safety: [string, string, string];
  altLine: string;
  price: string;
  trial: string;
  legal: string;
  online: string;
  teamOpener: string;
  language: string;
  messages: [Line, Line, Line, Line];
  calendar: string;
};

export const copy: Record<Lang, Copy> = {
  fr: {
    line1: "Un client sans réponse va ailleurs.",
    line2: "L'agent répond à votre place, comme une personne.",
    intro: [
      "Je peux être votre agent.",
      "Plus vite. Aucun rendez-vous oublié.",
      "Je m'occupe de vos clients.",
    ],
    open: "Montrez-moi",
    storyBad: "Sans l'agent.",
    storyGood: "Avec l'agent.",
    storyMiss: [
      "Bonjour, vous avez une place demain ?",
      "Vous êtes là ?",
      "Pas de réponse. J'irai ailleurs.",
    ],
    storyBook: [
      "Bonjour, vous avez une place demain ?",
      "Oui. Demain à 17h30. Je vous la garde.",
      "Demain, 17h30 · Contrôle",
    ],
    sub: "Chaque rendez-vous est noté dans Google Calendar. Aucun n'est oublié.",
    pilot: "Nous ouvrons les premières places.",
    afterHours: "Le cabinet est fermé. Le rendez\u2011vous est quand même pris.",
    types: ["Salons", "Cabinets", "Garages", "Restaurants", "Boutiques"],
    team: "Écrire à l'équipe",
    cta: "Essayer 7 jours",
    ctaNote: "Sans carte. Votre propre agent, pendant 7 jours.",
    example: "Exemple",
    you: "Vous",
    agent: "L'agent",
    desk: "Cabinet dentaire",
    client: "Cliente",
    groupTitle: "Il apprend en vous parlant.",
    groupHeader: "Vous et l'agent",
    groupOwner:
      "Ouverts du lundi au samedi, de 9h à 18h. Contrôle 50 euros. Si vous ne savez pas, demandez-moi.",
    groupAgent:
      "C'est noté. Je parle comme quelqu'un de l'équipe. Si je ne sais pas, je vous demande.",
    calendarTitle: "Le calendrier se remplit tout seul.",
    firstDay: [
      {
        title: "Connectez le numéro WhatsApp Business.",
        body: "Les clients écrivent le numéro qu'ils ont déjà.",
      },
      {
        title: "Parlez dans le groupe.",
        body: "Vous donnez les horaires, les prix, et ce qu'il doit demander.",
      },
      {
        title: "Connectez Google Calendar.",
        body: "Le rendez-vous y est écrit, et le créneau n'est plus libre.",
      },
    ],
    whatIfTitle: "Et si…",
    whatIf: [
      {
        q: "Le client est énervé ?",
        a: "L'agent reste calme, répond, et vous propose de prendre le relais.",
      },
      {
        q: "Deux clients veulent la même heure ?",
        a: "Impossible : le créneau est bloqué dans Google Calendar dès le premier rendez-vous.",
      },
      {
        q: "Un message à 2h du matin ?",
        a: "L'agent répond et note le rendez-vous. Vous lisez au réveil.",
      },
      {
        q: "Le client demande une personne ?",
        a: "L'agent vous passe la main. Vous répondez vous-même.",
      },
    ],
    rules: [
      "Le numéro reste le vôtre.",
      "Vous lisez la conversation et vous pouvez répondre à la place de l'agent.",
      "S'il ne sait pas, il vous demande.",
      "Aucun rendez-vous n'est oublié : le créneau pris n'est plus proposé.",
      "Il répond dans la langue du client : français, anglais ou arabe.",
    ],
    safetyTitle: "Votre numéro, vos données.",
    safety: [
      "La plateforme WhatsApp Business officielle.",
      "Vos messages et vos clients restent à vous.",
      "Déconnexion en un message.",
    ],
    altLine:
      "WhatsApp sait dire « nous revenons vers vous ». L'agent répond, propose un créneau, et le note.",
    price: "49 € par mois. Résiliation en un message.",
    trial: "7 jours d'essai, sans carte. Vous ne payez que si vous restez.",
    legal: "Arden, France  |  Mentions légales  |  Confidentialité",
    online: "en ligne",
    teamOpener: "Bonjour, je voudrais en parler pour mon commerce.",
    language: "Langue",
    messages: [
      {
        from: "client",
        text: "Bonjour, vous avez une place demain en fin de journée ?",
      },
      {
        from: "desk",
        text: "Bonjour. Oui, demain à 17h30 le docteur peut vous prendre. Je vous la garde ?",
      },
      { from: "client", text: "Oui, pour un contrôle." },
      { from: "desk", text: "Parfait. À demain, 17h30. Je vous attends." },
    ],
    calendar: "Demain, 17h30, Contrôle",
  },
  en: {
    line1: "An unanswered client goes elsewhere.",
    line2: "The agent answers for you, like a person.",
    intro: [
      "I can be your agent.",
      "Faster work. No missed appointment.",
      "I handle your customers.",
    ],
    open: "Show me",
    storyBad: "Without the agent.",
    storyGood: "With the agent.",
    storyMiss: [
      "Hello, do you have a slot tomorrow?",
      "Are you there?",
      "No answer. I'll go somewhere else.",
    ],
    storyBook: [
      "Hello, do you have a slot tomorrow?",
      "Yes. Tomorrow at 5:30. I'll keep it.",
      "Tomorrow, 5:30 pm · Check-up",
    ],
    sub: "Every visit is written into Google Calendar. None is missed.",
    pilot: "We are opening the first spots now.",
    afterHours: "The office is closed. The visit is booked anyway.",
    types: ["Salons", "Clinics", "Garages", "Restaurants", "Shops"],
    team: "Write to the team",
    cta: "Try for 7 days",
    ctaNote: "No card. Your own agent, for 7 days.",
    example: "Example",
    you: "You",
    agent: "The agent",
    desk: "Dental office",
    client: "Client",
    groupTitle: "It learns by talking with you.",
    groupHeader: "You and the agent",
    groupOwner:
      "Open Monday to Saturday, 9 am to 6 pm. A check-up is 50 euros. If you are not sure, ask me.",
    groupAgent:
      "Noted. I speak like someone on the team. If I do not know, I ask you.",
    calendarTitle: "The calendar fills itself.",
    firstDay: [
      {
        title: "Connect the WhatsApp Business number.",
        body: "Clients write the number they already have.",
      },
      {
        title: "Talk in the group.",
        body: "You give the hours, the prices, and what it must ask.",
      },
      {
        title: "Connect Google Calendar.",
        body: "The visit is written there, and the slot is no longer free.",
      },
    ],
    whatIfTitle: "What if…",
    whatIf: [
      {
        q: "The client is angry?",
        a: "The agent stays calm, answers, and offers to hand the thread to you.",
      },
      {
        q: "Two clients want the same time?",
        a: "Impossible: the slot is blocked in Google Calendar on the first booking.",
      },
      {
        q: "A message at 2 am?",
        a: "The agent answers and books the visit. You read it when you wake up.",
      },
      {
        q: "The client asks for a person?",
        a: "The agent hands over to you. You answer yourself.",
      },
    ],
    rules: [
      "The number stays yours.",
      "You read the thread and you can answer instead of the agent.",
      "If it does not know, it asks you.",
      "No appointment is missed: a taken slot is not offered again.",
      "It answers in the client's language: French, English, or Arabic.",
    ],
    safetyTitle: "Your number, your data.",
    safety: [
      "The official WhatsApp Business Platform.",
      "Your messages and your clients stay yours.",
      "Disconnect in one message.",
    ],
    altLine:
      "WhatsApp can say “we'll get back to you”. The agent answers, offers a slot, and books it.",
    price: "€49 a month. Cancel in one message.",
    trial: "7 days to try, no card asked. You only pay if you stay.",
    legal: "Arden, France  |  Legal notice  |  Privacy",
    online: "online",
    teamOpener: "Hello, I want to talk about this for my business.",
    language: "Language",
    messages: [
      {
        from: "client",
        text: "Hello, do you have a slot tomorrow, late in the day?",
      },
      {
        from: "desk",
        text: "Hello. Yes, the doctor can see you tomorrow at 5:30 pm. Shall I keep it?",
      },
      { from: "client", text: "Yes, for a check-up." },
      { from: "desk", text: "Perfect. Tomorrow at 5:30 pm. We'll be expecting you." },
    ],
    calendar: "Tomorrow, 5:30 pm, Check-up",
  },
  ar: {
    line1: "الزبون بلا رد يذهب لغيرك.",
    line2: "الوكيل يرد عنك، كأنه شخص.",
    intro: ["يمكنني أن أكون وكيلك.", "عمل أسرع. لا يضيع أي موعد.", "أتولى زبائنك."],
    open: "أرني",
    storyBad: "بدون الوكيل.",
    storyGood: "مع الوكيل.",
    storyMiss: ["مرحبا، هل لديكم مكان غدا؟", "هل أنتم هنا؟", "لا رد. سأذهب لغيركم."],
    storyBook: ["مرحبا، هل لديكم مكان غدا؟", "نعم. غدا الساعة 17:30. أحجزه لك.", "غدا 17:30 · فحص"],
    sub: "كل موعد يُكتب في تقويم غوغل. لا يضيع أي موعد.",
    pilot: "نفتح الأماكن الأولى الآن.",
    afterHours: "العيادة مغلقة. الموعد يُحجز رغم ذلك.",
    types: ["صالونات", "عيادات", "كراجات", "مطاعم", "محلات"],
    team: "راسل الفريق",
    cta: "جرّب 7 أيام",
    ctaNote: "بدون بطاقة. وكيلك الخاص، لمدة 7 أيام.",
    example: "مثال",
    you: "أنت",
    agent: "الوكيل",
    desk: "عيادة الأسنان",
    client: "زبون",
    groupTitle: "يتعلم وهو يكلمك.",
    groupHeader: "أنت والوكيل",
    groupOwner:
      "نفتح من الاثنين إلى السبت، من 9 إلى 18. الفحص 50 يورو. إذا لم تعرف، اسألني.",
    groupAgent: "تم. أتكلم كشخص من الفريق. إذا لم أعرف، أسألك.",
    calendarTitle: "التقويم يمتلئ وحده.",
    firstDay: [
      {
        title: "صل رقم واتساب للأعمال.",
        body: "الزبائن يكتبون الرقم الذي يعرفونه.",
      },
      {
        title: "تكلم في المجموعة.",
        body: "تعطي المواعيد والأسعار وما يجب أن يسأل عنه.",
      },
      {
        title: "صل تقويم غوغل.",
        body: "الموعد يُكتب هناك، والوقت لا يبقى فارغا.",
      },
    ],
    whatIfTitle: "ماذا لو…",
    whatIf: [
      {
        q: "الزبون غاضب؟",
        a: "الوكيل يبقى هادئا، يرد، ويعرض عليك أن تتولى الحديث.",
      },
      {
        q: "زبونان يريدان الوقت نفسه؟",
        a: "مستحيل: الوقت يُحجز في تقويم غوغل من أول موعد.",
      },
      {
        q: "رسالة في الثانية فجرا؟",
        a: "الوكيل يرد ويسجل الموعد. تقرأه عندما تستيقظ.",
      },
      {
        q: "الزبون يطلب شخصا حقيقيا؟",
        a: "الوكيل يمرر الحديث إليك. ترد بنفسك.",
      },
    ],
    rules: [
      "الرقم يبقى رقمك.",
      "تقرأ المحادثة ويمكنك الرد بدل الوكيل.",
      "إذا لم يعرف، يسألك.",
      "لا يضيع أي موعد: الوقت المحجوز لا يُعرض مرة أخرى.",
      "يرد بلغة الزبون: الفرنسية أو الإنجليزية أو العربية.",
    ],
    safetyTitle: "رقمك وبياناتك.",
    safety: [
      "منصة واتساب للأعمال الرسمية.",
      "رسائلك وزبائنك يبقون لك.",
      "الفصل برسالة واحدة.",
    ],
    altLine: "واتساب يعرف أن يقول «سنعود إليك». الوكيل يرد، يقترح وقتا، ويسجله.",
    price: "49 € شهريا. الإلغاء برسالة واحدة.",
    trial: "7 أيام للتجربة، بدون بطاقة. تدفع فقط إذا بقيت.",
    legal: "Arden, France  |  الإشعارات القانونية  |  الخصوصية",
    online: "متصل الآن",
    teamOpener: "مرحبا، أريد الحديث عن هذا لتجارتي.",
    language: "اللغة",
    messages: [
      {
        from: "client",
        text: "مرحبا، هل يوجد مكان غدا في آخر النهار؟",
      },
      {
        from: "desk",
        text: "مرحبا. نعم، الطبيب يقدر يستقبلك غدا الساعة 17:30. أثبّته لك؟",
      },
      { from: "client", text: "نعم، لفحص." },
      { from: "desk", text: "تمام. غدا 17:30. بانتظارك." },
    ],
    calendar: "غدا، 17:30، فحص",
  },
};

// All site content lives here so it can be updated without touching layout code.
// Sources: maryamustafa.com, lums.edu.pk faculty profile and news, awaazesehat.com,
// thenationalaihub.com, gatesfoundation.org. Verify with Dr. Mustafa before going public.

export type ThemeId = 'health' | 'privacy' | 'gender' | 'finance' | 'perception' | 'ai';

export const themes: Record<ThemeId, { label: string; blurb: string }> = {
  health: {
    label: 'Maternal & intimate health',
    blurb:
      'Designing care technology that works within religious, familial and patriarchal realities rather than against them.',
  },
  privacy: {
    label: 'Privacy & security',
    blurb:
      'How privacy, threats and safety look outside W.E.I.R.D. populations: teens, content creators and women in Pakistan.',
  },
  gender: {
    label: 'Gender & digital spaces',
    blurb:
      "Women-only safe spaces, digital mobility and feminist HCI from the Global South.",
  },
  finance: {
    label: 'Financial inclusion',
    blurb: 'Digital financial needs of micro-entrepreneur women and the limits of mobile money.',
  },
  perception: {
    label: 'Perception & EEG',
    blurb:
      'ElectroEncephaloGraphics: using brain signals to measure how people perceive rendered images, video and virtual characters.',
  },
  ai: {
    label: 'Society-centred AI',
    blurb: 'Safe, trustworthy, community-governed AI systems for sustainable development.',
  },
};

export type Publication = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  short?: string; // venue shorthand chip, e.g. CHI
  url?: string;
  themes: ThemeId[];
  kind?: 'paper' | 'article';
};

export const publications: Publication[] = [
  {
    year: 2026,
    title:
      'Awaaz-e-Sehat: A Mobile Voice-based AI System for EMR Generation and Clinical Decision Support in Low-resource Maternal Healthcare',
    authors: 'Interactive Media Lab, LUMS (full author list on the ACM Digital Library)',
    venue: 'Proc. ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (UbiComp / IMWUT)',
    short: 'UbiComp',
    url: 'https://doi.org/10.1145/3790115',
    themes: ['health', 'ai'],
  },
  {
    year: 2025,
    title: 'Unanticipated Lessons from Communities: Navigating Society-Centered Research in the AI Era',
    authors:
      'Ding Wang, Remi Denton, Anoop K. Sinha, Shruti Sheth, Lauren Wilcox, Maryam Mustafa, Motahhare Eslami, Ken Holstein, Maarten Sap, Angela D. R. Smith, Andrea G. Parker, Neha Kumar, Naveena Karusala, Tawanna R. Dillahunt, Jared Lee Katzman',
    venue: 'Extended Abstracts of the CHI Conference on Human Factors in Computing Systems (CHI EA ’25)',
    short: 'CHI EA',
    url: 'https://doi.org/10.1145/3706599.3716290',
    themes: ['ai'],
  },
  {
    year: 2025,
    title: "Digital access and women's work in Pakistan: Constraints, use patterns, and policy directions",
    authors: 'Hadia Majid, Maryam Mustafa, Maria Nazar',
    venue: 'Development Policy Review 43(6)',
    short: 'DPR',
    url: 'https://onlinelibrary.wiley.com/doi/pdf/10.1111/dpr.70042',
    themes: ['gender', 'finance'],
  },
  {
    year: 2024,
    title:
      '“I chose to fight, be brave, and to deal with it”: Threat Experiences and Security Practices of Pakistani Content Creators',
    authors: 'Lea Gröber, Waleed Arshad, Angelica Goetzen, Elissa M. Redmiles, Maryam Mustafa, Katharina Krombholz',
    venue: '33rd USENIX Security Symposium',
    short: 'USENIX Sec',
    url: 'https://www.usenix.org/conference/usenixsecurity24/presentation/gr%C3%B6ber-content-creators',
    themes: ['privacy', 'gender'],
  },
  {
    year: 2023,
    title:
      'Pakistani Teens and Privacy: How Gender Disparities, Religion and Family Values Impact the Privacy Design Space',
    authors: 'Maryam Mustafa, Abdul Moeed Asad, Shehrbano Hassan, Urooj Haider, Zainab Durrani, Katharina Krombholz',
    venue: 'ACM SIGSAC Conference on Computer and Communications Security (CCS)',
    short: 'CCS',
    url: 'https://rb.gy/6tqt1',
    themes: ['privacy', 'gender'],
  },
  {
    year: 2023,
    title: '“Stalking is immoral but not illegal”: Understanding Security, Cyber Crimes and Threats in Pakistan',
    authors: 'Afaq Ashraf, Taha, Cornelius J. König, Mobin Javed, Maryam Mustafa',
    venue: 'Nineteenth Symposium on Usable Privacy and Security (SOUPS)',
    short: 'SOUPS',
    url: 'https://www.usenix.org/conference/soups2023/presentation/ashraf',
    themes: ['privacy'],
  },
  {
    year: 2022,
    title: "Transformative digital spaces? Investigating women's digital mobilities in Pakistan",
    authors: 'Hadia Majid, Maryam Mustafa',
    venue: 'Gender & Development 30(3)',
    short: 'G&D',
    url: 'https://www.tandfonline.com/doi/full/10.1080/13552074.2022.2130516',
    themes: ['gender'],
  },
  {
    year: 2022,
    title:
      '“Ask this from the person who has private stuff”: Privacy Perceptions, Behaviours and Beliefs Beyond W.E.I.R.D.',
    authors: 'Sheza Naveed, Hamza Naveed, Mobin Javed, Maryam Mustafa',
    venue: 'CHI Conference on Human Factors in Computing Systems (CHI ’22)',
    short: 'CHI',
    themes: ['privacy'],
  },
  {
    year: 2022,
    title: 'Moderation as Empowerment: Creating and Managing Women-Only Digital Safe Spaces',
    authors: 'Tawfiq Ammari, Momina Nofal, Mustafa Naseem, Maryam Mustafa',
    venue: 'Proceedings of the ACM on Human-Computer Interaction (CSCW)',
    short: 'CSCW',
    themes: ['gender'],
  },
  {
    year: 2022,
    title: 'Aunties, Strangers, and the FBI: Online Privacy Concerns and Experiences of Muslim-American Women',
    authors: 'Tanisha Afnan, Yixin Zou, Maryam Mustafa, Mustafa Naseem, Florian Schaub',
    venue: 'Eighteenth Symposium on Usable Privacy and Security (SOUPS)',
    short: 'SOUPS',
    url: 'https://www.usenix.org/conference/soups2022/presentation/afnan',
    themes: ['privacy', 'gender'],
  },
  {
    year: 2021,
    title: "Religion and Women's Intimate Health: Towards an Inclusive Approach to Healthcare",
    authors: 'Maryam Mustafa, Kimia Tuz Zaman, Tallal Ahmad, Amna Batool, Masitah Ghazali',
    venue: 'CHI Conference on Human Factors in Computing Systems (CHI ’21)',
    short: 'CHI',
    url: 'https://doi.org/10.1145/3411764.3445605',
    themes: ['health', 'gender'],
  },
  {
    year: 2020,
    title: 'Designing Digital Safe Spaces for Peer Support and Connectivity in Patriarchal Contexts',
    authors: 'Mustafa Naseem, Fouzia Younas, Maryam Mustafa',
    venue: 'Proceedings of the ACM on Human-Computer Interaction 4, CSCW2',
    short: 'CSCW',
    url: 'https://doi.org/10.1145/3415217',
    themes: ['gender'],
  },
  {
    year: 2020,
    title: 'Patriarchy and Social Media: Women Only Facebook Groups as Safe Spaces for Support Seeking in Pakistan',
    authors: 'Fouzia Younas, Mustafa Naseem, Maryam Mustafa',
    venue: 'International Conference on Information and Communication Technologies and Development (ICTD 2020)',
    short: 'ICTD',
    url: 'https://dl.acm.org/doi/abs/10.1145/3392561.3394639',
    themes: ['gender'],
  },
  {
    year: 2020,
    title: 'Patriarchy, Maternal Health and Spiritual Healing: Designing Maternal Health Interventions in Pakistan',
    authors: 'Maryam Mustafa, Amna Batool, Beenish Fatima, Fareeda Nawaz, Kentaro Toyama, Agha Ali Raza',
    venue: 'CHI Conference on Human Factors in Computing Systems (CHI 2020)',
    short: 'CHI',
    url: 'https://doi.org/10.1145/3313831.3376294',
    themes: ['health', 'gender'],
  },
  {
    year: 2019,
    title: 'Designing ICT interventions for women in Pakistan',
    authors: 'Maryam Mustafa, Amna Batool, Agha Ali Raza',
    venue: 'Communications of the ACM 62(11)',
    short: 'CACM',
    url: 'https://dl.acm.org/doi/fullHtml/10.1145/3355696',
    themes: ['gender', 'health'],
  },
  {
    year: 2019,
    title: 'Digital Financial Needs of Micro-entrepreneur Women in Pakistan: Is Mobile Money the Answer?',
    authors: 'Maryam Mustafa, Noor Mazhar, Ayesha Asghar, Maryem Zafar Usmani, Lubna Razaq, Richard Anderson',
    venue: 'CHI Conference on Human Factors in Computing Systems (CHI 2019)',
    short: 'CHI',
    url: 'https://dl.acm.org/doi/abs/10.1145/3290605.3300490',
    themes: ['finance', 'gender'],
  },
  {
    year: 2019,
    title: 'Immersive EEG: Evaluating Electroencephalography in Virtual Reality',
    authors:
      'Jan-Philipp Tauscher, Fabian Wolf Schottky, Steve Grogorick, Paul Maximilian Bittner, Maryam Mustafa, Marcus Magnor',
    venue: 'IEEE Conference on Virtual Reality and 3D User Interfaces (VR)',
    short: 'IEEE VR',
    url: 'https://ieeexplore.ieee.org/abstract/document/8797858/',
    themes: ['perception'],
  },
  {
    year: 2018,
    title: 'Analysis of neural correlates of saccadic eye movements',
    authors: 'Jan-Philipp Tauscher, Fabian Wolf Schottky, Steve Grogorick, Marcus Magnor, Maryam Mustafa',
    venue: 'ACM Symposium on Applied Perception (SAP)',
    short: 'SAP',
    url: 'https://dl.acm.org/doi/abs/10.1145/3225153.3225164',
    themes: ['perception'],
  },
  {
    year: 2017,
    title: 'Comparative analysis of three different modalities for perception of artifacts in videos',
    authors: 'Jan-Philipp Tauscher, Maryam Mustafa, Marcus Magnor',
    venue: 'ACM Transactions on Applied Perception (TAP) 14',
    short: 'TAP',
    url: 'https://dl.acm.org/doi/abs/10.1145/3129289',
    themes: ['perception'],
  },
  {
    year: 2017,
    title: 'How Human Am I? EEG-based Evaluation of Virtual Characters',
    authors: 'Maryam Mustafa, Stefan Guthe, Jan-Philipp Tauscher, Michael Goesele, Marcus Magnor',
    venue: 'CHI Conference on Human Factors in Computing Systems (CHI 2017)',
    short: 'CHI',
    url: 'https://dl.acm.org/doi/abs/10.1145/3025453.3026043',
    themes: ['perception'],
  },
  {
    year: 2016,
    title: 'EEG Based Analysis of the Perception of Computer-Generated Faces',
    authors: 'Maryam Mustafa, Marcus Magnor',
    venue: 'European Conference on Visual Media Production (CVMP 2016)',
    short: 'CVMP',
    url: 'https://dl.acm.org/doi/abs/10.1145/2998559.2998563',
    themes: ['perception'],
  },
  {
    year: 2015,
    title: 'ElectroEncephaloGraphics: A Novel Modality For Graphics Research',
    authors: 'Maryam Mustafa',
    venue: 'PhD thesis, TU Braunschweig (BoD – Books on Demand)',
    short: 'PhD',
    themes: ['perception'],
  },
  {
    year: 2015,
    title: 'ElectroEncephaloGraphics: Eine neue Modalität für die Grafikforschung',
    authors: 'Maryam Mustafa',
    venue: 'Gesellschaft für Informatik',
    short: 'GI',
    url: 'https://dl.gi.de/handle/20.500.12116/4583',
    themes: ['perception'],
  },
  {
    year: 2014,
    title: 'ElectroEncephaloGraphics: Making waves in computer graphics research',
    authors: 'Maryam Mustafa, Marcus Magnor',
    venue: 'IEEE Computer Graphics and Applications 34',
    short: 'IEEE CG&A',
    url: 'https://ieeexplore.ieee.org/abstract/document/6894489/',
    themes: ['perception'],
  },
  {
    year: 2013,
    title: 'The Human in the Loop: EEG-Driven Photo Optimization',
    authors: 'Maryam Mustafa, Stefan Guthe, Marcus Magnor',
    venue: 'Technical report, Computer Graphics Lab, TU Braunschweig',
    short: 'Tech report',
    url: 'https://publikationsserver.tu-braunschweig.de/servlets/MCRFileNodeServlet/dbbs_derivate_00032731/ICGTechReport-2013-11-20.pdf',
    themes: ['perception'],
  },
  {
    year: 2012,
    title: 'Single-trial EEG classification of artifacts in videos',
    authors: 'Maryam Mustafa, Stefan Guthe, Marcus Magnor',
    venue: 'ACM Transactions on Applied Perception (TAP) 9',
    short: 'TAP',
    url: 'https://dl.acm.org/doi/abs/10.1145/2325722.2325725',
    themes: ['perception'],
  },
  {
    year: 2012,
    title: 'EEG analysis of implicit human visual perception',
    authors: 'Maryam Mustafa, Lea Lindemann, Marcus Magnor',
    venue: 'SIGCHI Conference on Human Factors in Computing Systems (CHI 2012)',
    short: 'CHI',
    url: 'https://dl.acm.org/doi/abs/10.1145/2207676.2207746',
    themes: ['perception'],
  },
  {
    year: 2010,
    title:
      'Awareness beyond the desktop: exploring attention and distraction with a projected peripheral-vision display',
    authors: 'Jeremy Birnholtz, Lindsay Reynolds, Eli Luxenberg, Carl Gutwin, Maryam Mustafa',
    venue: 'Graphics Interface 2010',
    short: 'GI',
    url: 'https://pdfs.semanticscholar.org/01de/fceadd2f29cc86d96991724ffff5d12bd809.pdf',
    themes: ['perception'],
  },
  {
    year: 2010,
    title: 'Comparing awareness and distraction between desktop and peripheral-vision displays',
    authors: 'Lindsay Reynolds, Jeremy Birnholtz, Eli Luxenberg, Carl Gutwin, Maryam Mustafa',
    venue: "CHI ’10 Extended Abstracts on Human Factors in Computing Systems",
    short: 'CHI EA',
    url: 'https://dl.acm.org/doi/abs/10.1145/1753846.1754020',
    themes: ['perception'],
  },
  {
    year: 2021,
    title: 'The Shape of Our Feminisms',
    authors: 'Maryam Mustafa',
    venue: 'XRDS 27(3)',
    short: 'XRDS',
    url: 'https://doi.org/10.1145/3456766',
    themes: ['gender'],
    kind: 'article',
  },
  {
    year: 2020,
    title: 'Negotiating Borders Through Feminisms',
    authors: 'Maryam Mustafa',
    venue: 'ACM Interactions 27(6)',
    short: 'Interactions',
    url: 'https://doi.org/10.1145/3427099',
    themes: ['gender'],
    kind: 'article',
  },
  {
    year: 2020,
    title: 'IslamicHCI: Designing with and within Muslim Populations',
    authors:
      'Maryam Mustafa, Shaimaa Lazem, Ebtisam Alabdulqader, Kentaro Toyama, Sharifa Sultana, Samia Ibtasam, Richard Anderson, Syed Ishtiaque Ahmed',
    venue: 'Extended Abstracts of the 2020 CHI Conference (CHI EA ’20)',
    short: 'CHI EA',
    url: 'https://dl.acm.org/doi/abs/10.1145/3334480.3375151',
    themes: ['gender', 'health'],
    kind: 'article',
  },
];

export const roles = [
  { title: 'Director', org: 'National AI Hub', href: 'https://thenationalaihub.com/' },
  { title: 'Director', org: 'Saida Waheed Gender Center', href: 'https://swgi.lums.edu.pk/' },
  { title: 'Lead', org: 'Global Edge AI Lab', href: 'https://www.linkedin.com/company/global-edge-ai-lab/' },
  { title: 'Founder', org: 'Awaaz-e-Sehat', href: 'https://www.awaazesehat.com/' },
  { title: 'Lead', org: 'Interactive Media Lab, LUMS' },
];

export const journey = [
  { when: 'BSc', title: 'Computer Science (Hons)', place: 'LUMS, Lahore' },
  { when: 'MS', title: 'Computer Science, as a Fulbright scholar', place: 'Cornell University, New York' },
  { when: 'PhD 2015', title: 'ElectroEncephaloGraphics', place: 'TU Braunschweig, Germany' },
  { when: '2018–19', title: 'Taught HCI and research methods', place: 'Information Technology University, Lahore' },
  { when: 'Now', title: 'Associate Professor of Computer Science', place: 'LUMS, Lahore' },
];

export const awaaz = {
  stats: [
    { value: 500, suffix: '+', label: 'electronic medical records created' },
    { value: 96, suffix: '%', label: 'record accuracy' },
    { value: 300, suffix: '+', label: 'clinical red flags caught' },
  ],
  statsNote: 'From a seven-month deployment at Shalamar Hospital, Lahore.',
  steps: [
    {
      k: 'Speak',
      d: 'A health worker talks through the antenatal visit in Urdu, on an ordinary smartphone.',
    },
    {
      k: 'Structure',
      d: 'Speech recognition tuned for local languages turns the conversation into a structured medical record.',
    },
    {
      k: 'Flag',
      d: 'The record is checked for risks such as pre-eclampsia and gestational diabetes.',
    },
    {
      k: 'Oversee',
      d: 'Clinicians review records and flags on a dashboard; mothers can also answer questions over WhatsApp before a visit.',
    },
  ],
  funders: ['Gates Foundation', 'Google Research', 'Digital Square at PATH', 'Patrick J. McGovern Foundation', 'LUMS'],
};

export const hub = {
  milestones: [
    { when: 'Mar 2026', what: 'Multi-year Gates Foundation grant establishes the Hub at LUMS, with Aga Khan University.' },
    { when: 'May 2026', what: 'AI × Health 2026: 150+ attendees from all four provinces; 15 organisations present tools.' },
    { when: 'Jul 2026', what: 'MoU with the Ministry of National Health Services, Regulations & Coordination, Islamabad.' },
    { when: 'Aug 2026', what: 'MoU with the Government of Balochistan.' },
    { when: 'Sep 2026', what: 'MoUs with the Office of AI Punjab and, with AKU, the Government of Sindh.' },
    { when: 'Oct 2026', what: 'Awaaz-e-Sehat piloted at two primary healthcare sites in Punjab.' },
  ],
  languages: ['Urdu', 'Punjabi', 'Sindhi', 'Pashto'],
  places: [
    { name: 'Lahore', note: 'LUMS · Hub HQ · Office of AI Punjab' },
    { name: 'Karachi', note: 'Aga Khan University · Govt. of Sindh' },
    { name: 'Islamabad', note: 'Ministry of National Health Services' },
    { name: 'Quetta', note: 'Government of Balochistan' },
  ],
};

export const recognition = [
  { when: '2026', title: 'Google Society-Centered AI Research Award', note: 'With Dr. Farah Nadeem, for community-governed AI alignment in low-resource contexts.' },
  { when: '2026', title: 'Gates Foundation multi-year grant', note: "To establish Pakistan's first National AI Hub." },
  { when: '', title: 'Google Academic Research Award', note: 'To scale Awaaz-e-Sehat.' },
  { when: '2023', title: '78th UN General Assembly', note: 'Presented AI for maternal health in Pakistan at the session on AI for the SDGs.' },
  { when: '2023', title: 'Gates Grand Challenges: Catalyzing Equitable AI Use', note: 'For Awaaz-e-Sehat: voice-enabled electronic records for maternal healthcare.' },
  { when: '', title: 'Fulbright Scholar', note: 'Masters in Computer Science, Cornell University.' },
];

export const people = {
  phd: ['Amna Shahnawaz'],
  associates: ['Ayesha Shafique', 'Umer Naeem', 'Rimsha Sarfaraz', 'Muhammad Ali Raza'],
  assistants: ['Shanzay', 'Waleed Arshad', 'Bakhtawar Ahtisham', 'Amna Rauf', 'Mahnoor Zakir', 'Aimen Waqar'],
  alumni: [
    { name: 'Taha', next: 'Masters, Purdue' },
    { name: 'Momina Nofal', next: 'Masters, Cornell' },
    { name: 'Sarvech Qadir', next: 'PhD, NC State' },
    { name: 'Mohiba Ahmed', next: 'Masters, NYU' },
    { name: 'Tallal Ahmed', next: 'PhD, UW–Madison' },
    { name: 'Hamza Naveed', next: 'Masters, Michigan' },
    { name: 'Sheza Naveed', next: 'Masters, Michigan' },
    { name: 'Abdul Moeed Asad', next: 'Masters, Purdue' },
    { name: 'Umme Ammara', next: 'Masters, Georgia Tech' },
    { name: 'Syeda Masooma Naqvi' },
    { name: 'Maria Nazar' },
    { name: 'Ahmed Abdullah Tariq' },
    { name: 'Farva Batool' },
    { name: 'Fareeda Nawaz' },
  ],
};

export const teaching = [
  { code: 'CS 100', name: 'Computational Problem Solving', where: 'LUMS', when: 'Fall 2019, 2020, 2021', level: 'Undergraduate' },
  { code: 'CS 5620', name: 'ICT for Development', where: 'LUMS', when: 'Spring 2020, 2021', level: 'Graduate' },
  { code: 'CS 202', name: 'Data Structures', where: 'LUMS', when: 'Spring 2019', level: 'Undergraduate' },
  { code: 'HCI', name: 'Human-Computer Interaction', where: 'ITU', when: 'Spring 2018, 2019', level: 'Undergraduate' },
  { code: 'RM', name: 'Research Methods in HCI', where: 'ITU', when: 'Fall 2018', level: 'Graduate' },
];

export const talks = [
  {
    title: 'Contextual bias, AI, and innovation in healthcare',
    host: 'Stanford Biodesign · Health Equity Discussion',
    youtube: 'a-LEISHO6x0',
  },
  {
    title: 'Patriarchy and Social Media: Women-only Facebook groups as safe spaces',
    host: 'ICTD 2020 · Paper session',
    youtube: 'gnghoaRqKng',
  },
  {
    title: "AI for Accelerating Progress on Society's Greatest Challenges",
    host: '78th United Nations General Assembly',
    href: 'https://www.state.gov/artificial-intelligence-for-accelerating-progress-on-the-sustainable-development-goals/',
  },
  { title: 'Gender and Human-Computer Interaction', host: 'Invited talk', href: 'https://x4d.org/session_3.html' },
];

export const press = [
  { outlet: 'Gates Foundation', title: 'How a computer scientist is using AI to save mothers’ lives in Pakistan', href: 'https://www.gatesfoundation.org/ideas/articles/ai-maternal-health-pakistan' },
  { outlet: 'The Express Tribune', title: 'From dai to AI: Lahore experiments with a virtual midwife', href: 'https://tribune.com.pk/story/2562847/from-dai-to-ai-lahore-experiments-with-a-virtual-midwife' },
  { outlet: 'U.S. Department of State', title: 'AI for Accelerating Progress on the Sustainable Development Goals', href: 'https://www.state.gov/artificial-intelligence-for-accelerating-progress-on-the-sustainable-development-goals/' },
  { outlet: 'Business Recorder', title: 'Dr Maryam Mustafa presents ‘Awaaz-e-Sehat’ project at UNGA', href: 'https://www.brecorder.com/news/40264670/dr-maryam-mustafa-presents-awaaz-e-sehat-project-at-unga' },
  { outlet: 'Gates Foundation', title: 'Announcing $5 million in Grand Challenges AI grants', href: 'https://www.gatesfoundation.org/ideas/articles/grand-challenges-ai-rfp-recipients-2023' },
  { outlet: 'Gates Notes', title: 'The road ahead reaches a turning point in 2024', href: 'https://www.gatesnotes.com/The-Year-Ahead-2024' },
  { outlet: 'LUMS', title: 'LUMS faculty showcases Gates-funded project at the 78th UN General Assembly', href: 'https://lums.edu.pk/news/lums-faculty-showcases-bill-melinda-gates-foundation-funded-project-78th-un-general-assembly' },
  { outlet: 'LUMS', title: "LUMS awarded major grant to establish Pakistan's first National AI Hub", href: 'https://lums.edu.pk/news/lums-awarded-major-grant-establish-pakistans-first-national-ai-hub' },
  { outlet: 'LUMS', title: 'LUMS faculty win Google Society-Centered AI award', href: 'https://lums.edu.pk/news/lums-faculty-win-google-society-centered-ai-award-let-communities-decide-how-ai-judged' },
  { outlet: 'Borgen Project', title: 'Awaaz-e-Sehat: AI health care in Pakistan', href: 'https://borgenproject.org/health-care-in-pakistan/' },
];

export const links = {
  lums: 'https://lums.edu.pk/lums_employee/6554',
  scholar: 'https://scholar.google.com/scholar?q=%22Maryam+Mustafa%22+LUMS',
  awaaz: 'https://www.awaazesehat.com/',
  hub: 'https://thenationalaihub.com/',
  department: 'https://sbasse.lums.edu.pk/department-of-computer-science',
};

// ---------------------------------------------------------------------------
// Field Journal edition
// ---------------------------------------------------------------------------

/**
 * Three of her paper titles are quotations from the people her studies
 * listened to. They are the chapter breaks of the page.
 */
export const voices = [
  {
    quote: 'Stalking is immoral but not illegal.',
    source: 'Understanding Security, Cyber Crimes and Threats in Pakistan · SOUPS 2023',
    href: 'https://www.usenix.org/conference/soups2023/presentation/ashraf',
  },
  {
    quote: 'I chose to fight, be brave, and to deal with it.',
    source: 'Threat Experiences of Pakistani Content Creators · USENIX Security 2024',
    href: 'https://www.usenix.org/conference/usenixsecurity24/presentation/gr%C3%B6ber-content-creators',
  },
  {
    quote: 'Ask this from the person who has private stuff.',
    source: 'Privacy Perceptions, Behaviours and Beliefs Beyond W.E.I.R.D. · CHI 2022',
  },
];

export type Chapter = {
  id: string;
  numeral: string;
  title: string;
  dek: string;
  body: string;
  themes: ThemeId[];
};

export const chapters: Chapter[] = [
  {
    id: 'care',
    numeral: 'I',
    title: 'Care',
    dek: 'Maternal and intimate health, designed around faith, family and the clinic as they really are.',
    body: 'From spiritual healing and patriarchy in maternal care to religion and women’s intimate health, this work starts from how women in Pakistan actually seek care, and designs technology that fits into those lives instead of asking them to change. It led directly to Awaaz-e-Sehat.',
    themes: ['health'],
  },
  {
    id: 'safety',
    numeral: 'II',
    title: 'Safety',
    dek: 'Privacy and security beyond W.E.I.R.D. assumptions.',
    body: 'Most security research is written about Western, educated, industrialised populations. Her studies with Pakistani teens, content creators and women, and with Muslim-American women, show how family, religion and gender reshape what privacy and threat mean, and what protective design has to do.',
    themes: ['privacy'],
  },
  {
    id: 'space',
    numeral: 'III',
    title: 'Space',
    dek: 'Women’s digital spaces, mobility and money.',
    body: 'Women-only online groups as places of support and moderation as empowerment; digital access and women’s work; whether mobile money really serves micro-entrepreneur women. Together, a picture of where women can move, speak and earn online, and what gets in the way.',
    themes: ['gender', 'finance'],
  },
  {
    id: 'scale',
    numeral: 'IV',
    title: 'Scale',
    dek: 'Society-centred AI, from one pilot to a national hub, and onto the phones it has to run on.',
    body: 'The newest chapter asks who gets to decide how AI is judged, and whether it holds up where it is used. It runs from community-governed AI alignment to Pakistan’s first nationally coordinated AI Hub, built with Aga Khan University to bring AI into maternal, newborn and child health across the provinces, and to the Global Edge AI Lab, which tests models on the low-cost phones frontline workers carry.',
    themes: ['ai'],
  },
];

/** Regional languages the Hub works in, with their names in their own scripts. */
export const hubLanguages = [
  { name: 'Urdu', native: 'اردو' },
  { name: 'Punjabi', native: 'پنجابی' },
  { name: 'Sindhi', native: 'سنڌي' },
  { name: 'Pashto', native: 'پښتو' },
];

/** The Global Edge AI Lab at LUMS, which she leads (launched in Bangkok). */
export const edgeLab = {
  name: 'Global Edge AI Lab',
  href: 'https://www.linkedin.com/company/global-edge-ai-lab/',
  line: 'So a model fails in the lab, not in someone’s hands.',
  body: 'The lab tests AI models on the low-cost phones frontline health workers actually use, under the conditions they actually work in. It launched in Bangkok alongside AI Hub leads from Rwanda, Nigeria and Senegal, whose field teams shape what gets tested.',
  conditions: [
    { k: 'Heat', d: 'Phones throttle and models slow down in the field.' },
    { k: 'Low battery', d: 'A model has to keep working on the last few percent.' },
    { k: 'Weak network', d: 'No assuming the cloud is a fast connection away.' },
  ],
  team: ['Naveed Anwar Bhatti', 'Farah Nadeem', 'Agha Ali Raza', 'Muhammad Ali Siddiqi', 'Murtaza Taj'],
};

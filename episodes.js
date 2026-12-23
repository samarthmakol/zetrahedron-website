/* ==========================================================
   ALL ZETRAHEDRON EPISODES, newest first

   To add an episode, copy one block from { to }, paste it at
   the top and change the words. "video" is the last part of
   the YouTube address. Leave photo as '' if there is no photo
   yet: the website then shows the topic on a blue card.
   ========================================================== */

const EPISODES = [
    {
        id: 'ruchi-singla',
        guest: 'Dr. Ruchi Singla',
        role: 'Research and startup incubation',
        topic: 'Funding, patents and incubators for new founders',
        about: 'Why an idea needs research before a launch, how patents and trademarks work, and what an incubator does for a founder.',
        group: 'business',
        minutes: 38,
        date: '2026-07-29',
        views: 186,
        video: 'uyHe1W_GdQE',
        photo: 'images/ruchi-singla.webp'
    },
    {
        id: 'ramandeep-saini',
        guest: 'Dr. Ramandeep Saini',
        role: 'Director Principal, CBSA Landran',
        topic: 'Is your degree still relevant?',
        about: 'Whether a degree from a smaller college still counts in the age of AI, and whether an internship beats a certificate.',
        group: 'careers',
        minutes: 26,
        date: '2026-07-24',
        views: 644,
        video: 'Krer-cIvDhg',
        photo: 'images/ramandeep-saini.webp'
    },
    {
        id: 'deepali-gulati',
        guest: 'Deepali Gulati',
        role: 'Co-founder, DiversityAce Business Consulting',
        topic: 'Does a young company need HR?',
        about: 'Hiring your first people, women in business, and growing a team without running out of money.',
        group: 'business',
        minutes: 31,
        date: '2026-06-23',
        views: 134,
        video: 'XH2PRBAiMHo',
        photo: 'images/deepali-gulati.webp'
    },
    {
        id: 'hitesh-gulati',
        guest: 'Hitesh Gulati',
        role: 'Founder, DiversityAce Business Consulting',
        topic: 'Starting a company while you are in college',
        about: 'How HR policies are written in practice, how incubation centres select founders, and how a first round of funding works.',
        group: 'business',
        minutes: 41,
        date: '2026-05-30',
        views: 118,
        video: '9UOGQHirtcI',
        photo: 'images/hitesh-gulati.webp'
    },
    {
        id: 'advocate-ekant',
        guest: 'Advocate Ekant',
        role: 'Corporate lawyer, Ekant Associates',
        topic: 'Company law every founder should know',
        about: 'Registering a private limited company, giving away equity, moonlighting, and what the POSH law asks of an employer.',
        group: 'business',
        minutes: 40,
        date: '2026-05-13',
        views: 45,
        video: 'kEk4lZ9uI6E',
        photo: 'images/advocate-ekant.webp'
    },
    {
        id: 'vivek-atray',
        guest: 'Vivek Atray',
        role: 'Former IAS officer and TEDx speaker',
        topic: 'Life after the civil services exam',
        about: 'A former IAS officer on life inside the service, the competition for UPSC, and what makes a life meaningful.',
        group: 'careers',
        minutes: 22,
        date: '2026-04-29',
        views: 207,
        video: 'nBEdYouKGRM',
        photo: 'images/vivek-atray.webp'
    },
    {
        id: 'arvind-chauhan-2',
        guest: 'Arvind Chauhan',
        role: 'Physics teacher, IIT Kanpur graduate',
        topic: 'The IIT tag: talent or label?',
        about: 'What the IIT name is worth at work, and what years of JEE preparation do to a student.',
        group: 'careers',
        minutes: 49,
        date: '2026-03-25',
        views: 795,
        video: 'Qb3-fZ9jj9s',
        photo: 'images/arvind-chauhan-2.webp'
    },
    {
        id: 'arvind-chauhan-1',
        guest: 'Arvind Chauhan',
        role: 'Physics teacher, IIT Kanpur graduate',
        topic: 'Four top-ten JEE ranks from one class',
        about: 'How a single batch of one physics teacher produced all-India ranks 1, 4, 6 and 7.',
        group: 'careers',
        minutes: 53,
        date: '2026-03-23',
        views: 1113,
        video: 'fz3VTsHrRk8',
        photo: 'images/arvind-chauhan-1.webp'
    },
    {
        id: 'ashok-kataria',
        guest: 'Dr. Ashok Kataria',
        role: 'Chemistry teacher',
        topic: 'Preparing for JEE: what it takes',
        about: 'Exam pressure, difficulties with inorganic chemistry, and staying healthy during preparation.',
        group: 'careers',
        minutes: 32,
        date: '2026-03-22',
        views: 1646,
        video: 'r46Jm5AOzwM',
        photo: 'images/ashok-kataria.webp'
    },
    {
        id: 'harpreet-kaur',
        guest: 'Harpreet Kaur',
        role: 'Biology teacher',
        topic: 'A strategy for NEET, and for overthinking',
        about: 'Preparing for NEET, handling overthinking, and choosing a career after three master’s degrees.',
        group: 'careers',
        minutes: 38,
        date: '2026-03-18',
        views: 504,
        video: 'uX2w2ud_EWU',
        photo: 'images/harpreet-kaur.webp'
    },
    {
        id: 'rajan-gupta',
        guest: 'Dr. Rajan Gupta',
        role: 'Dermatologist',
        topic: 'What works for skin, acne and ageing',
        about: 'How sugar affects your skin, what causes acne, and when retinol makes sense.',
        group: 'health',
        minutes: 42,
        date: '2026-03-15',
        views: 522,
        video: 'uicUzZAbIKs',
        photo: 'images/rajan-gupta.webp'
    }
];

/**
 * Intelligently generates a professional, high-quality product name based on the prompt.
 */
export function generateProjectName(prompt: string): string {
  if (!prompt || !prompt.trim()) return 'Untitled Project';

  let raw = prompt.trim();
  // Strip trailing punctuation
  raw = raw.replace(/[.!?,;:]+$/, '');
  const p = raw.toLowerCase();

  // Dictionary of high-quality explicit mappings for popular software themes
  const mappings = [
    { keys: ['student management', 'student dashboard', 'school management', 'student portal'], name: 'Student Dashboard' },
    { keys: ['placement tracker', 'placement management', 'college placement', 'job placement'], name: 'Placement Tracker Pro' },
    { keys: ['expense manager', 'roommate expense', 'split expense', 'split bill', 'bill splitter'], name: 'Expense Manager' },
    { keys: ['hospital management', 'healthcare', 'clinic management', 'doctor portal', 'medical system'], name: 'Hospital Management System' },
    { keys: ['resume analyzer', 'resume score', 'cv analyzer', 'resume feedback'], name: 'AI Resume Analyzer' },
    { keys: ['ecommerce', 'e-commerce', 'online store', 'shopping cart', 'shop platform'], name: 'E-Commerce Platform' },
    { keys: ['todo list', 'to-do list', 'task manager', 'task organizer', 'todo app', 'task list'], name: 'Task Organizer' },
    { keys: ['weather website', 'weather app', 'weather forecast', 'weather tracking', 'weather widget'], name: 'Weather Intelligence' },
    { keys: ['fitness tracker', 'workout tracker', 'gym tracker', 'workout app', 'fitness app'], name: 'Fitness Tracker Pro' },
    { keys: ['finance tracker', 'budget tracker', 'budget planner', 'personal finance', 'expense tracker'], name: 'Finance Flow' },
    { keys: ['chat app', 'messenger', 'chat room', 'realtime chat', 'slack clone'], name: 'Secure Chat Pro' },
    { keys: ['hotel booking', 'hotel reservation', 'room booking', 'hotel management'], name: 'Hotel Reservation System' },
    { keys: ['inventory management', 'warehouse management', 'stock tracker', 'inventory tracker'], name: 'Inventory Management System' },
    { keys: ['blog website', 'blog platform', 'content management', 'cms'], name: 'Modern Blog Platform' },
    { keys: ['recipe finder', 'cooking planner', 'meal planner', 'recipe app'], name: 'ChefCraft Recipe Hub' },
    { keys: ['quiz game', 'trivia', 'quiz app', 'quiz platform'], name: 'QuizQuest Live' },
    { keys: ['movie database', 'movie search', 'movie tracker', 'film database'], name: 'CineMatch Database' },
    { keys: ['habit tracker', 'habit builder', 'routine tracker'], name: 'HabitForge Pro' },
    { keys: ['social media', 'instagram clone', 'twitter clone', 'social network'], name: 'ConnectSocial Network' },
    { keys: ['music player', 'spotify clone', 'audio player', 'music streaming'], name: 'SoundStream Player' },
    { keys: ['portfolio website', 'personal portfolio', 'developer portfolio'], name: 'DevPortfolio Hub' },
  ];

  // Try to find an explicit match in the high-quality dictionary
  for (const mapping of mappings) {
    if (mapping.keys.some(key => p.includes(key))) {
      return mapping.name;
    }
  }

  // NLP: Intelligent cleanup of leading fillers
  let cleaned = raw;
  const leadingFillers = /^(build|create|make|design|generate|develop|want|need|a|an|the|website|app|application|platform|system|for|to|manage|track|with|please|i|of|some|any|simple|fully|functional|modern|elegant|beautiful|interactive|new|custom|web|offline|online|local)\s+/i;
  
  // Recursively clean leading fillers
  let lastCleaned = '';
  while (cleaned !== lastCleaned) {
    lastCleaned = cleaned;
    cleaned = cleaned.replace(leadingFillers, '').trim();
  }

  // Singularization mapping for targets
  const singularMap: Record<string, string> = {
    colleges: 'College',
    college: 'College',
    roommates: 'Roommate',
    roommate: 'Roommate',
    students: 'Student',
    student: 'Student',
    hospitals: 'Hospital',
    hospital: 'Hospital',
    employees: 'Employee',
    employee: 'Employee',
    users: 'User',
    user: 'User',
    customers: 'Customer',
    customer: 'Customer',
    teachers: 'Teacher',
    teacher: 'Teacher',
    schools: 'School',
    school: 'School',
    teams: 'Team',
    team: 'Team',
    events: 'Event',
    event: 'Event',
    tasks: 'Task',
    task: 'Task',
    books: 'Book',
    book: 'Book',
    recipes: 'Recipe',
    recipe: 'Recipe',
    movies: 'Movie',
    movie: 'Movie',
    games: 'Game',
    game: 'Game',
    products: 'Product',
    product: 'Product',
    athletes: 'Athlete',
    athlete: 'Athlete',
    developers: 'Developer',
    developer: 'Developer',
    kids: 'Kid',
    kid: 'Kid',
    children: 'Child',
    families: 'Family',
    family: 'Family',
    friends: 'Friend',
    businesses: 'Business',
    business: 'Business',
  };

  // Check for prepositions to swap structure, e.g., "X for Y" -> "Y X"
  // E.g., "placement tracker for colleges" -> X="placement tracker", Y="colleges" -> "College Placement Tracker"
  const prepositionMatch = cleaned.match(/^(.+?)\s+(for|of|to|with|using)\s+(.+)$/i);
  if (prepositionMatch) {
    const left = prepositionMatch[1].trim();
    const prep = prepositionMatch[2].toLowerCase().trim();
    const right = prepositionMatch[3].trim();

    // Skip if right part is a programming language or tech stack
    const isTechStack = /^(react|typescript|javascript|tailwind|vite|node|html|css|nextjs|next\.js|python|java|c#|sql|nosql|mongodb|postgres)$/i.test(right);
    
    if (!isTechStack && (prep === 'for' || prep === 'of')) {
      // Look up first word of the target part in singular map
      const targetFirstWord = right.split(' ')[0].toLowerCase();
      const singularTarget = singularMap[targetFirstWord] || (targetFirstWord.charAt(0).toUpperCase() + targetFirstWord.slice(1));
      
      // Re-capitalize the left part
      const leftTitle = left
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(' ');

      cleaned = `${singularTarget} ${leftTitle}`;
    } else {
      // Just keep the left part as the core product name
      cleaned = left;
    }
  }

  // Ensure trailing technical jargon is stripped (e.g. "using react and tailwind")
  cleaned = cleaned.replace(/\s+(using|with|built on|in)\s+.*$/gi, '').trim();

  // Convert to beautiful Title Case
  let title = cleaned
    .toLowerCase()
    .split(/\s+/)
    .map(word => {
      if (!word) return '';
      // Support hyphenated words
      return word
        .split('-')
        .map(subWord => subWord.charAt(0).toUpperCase() + subWord.slice(1))
        .join('-');
    })
    .join(' ');

  // Enforce length/word limits to keep names elegant and concise
  const words = title.split(' ');
  if (words.length > 4) {
    title = words.slice(0, 3).join(' ');
  }

  // Ensure it's not empty, fallback if so
  if (!title || title.trim() === '') {
    return 'AgentForge Project';
  }

  // Intelligently append professional software suffixes to short titles
  const lowercaseTitle = title.toLowerCase();
  const titleWordsCount = title.split(' ').length;

  if (titleWordsCount <= 2) {
    if (lowercaseTitle.includes('tracker')) {
      title = `${title} Pro`;
    } else if (lowercaseTitle.includes('manager') || lowercaseTitle.includes('organizer') || lowercaseTitle.includes('scheduler')) {
      title = `${title} System`;
    } else if (lowercaseTitle.includes('dashboard') || lowercaseTitle.includes('portal')) {
      // Keep as is
    } else if (lowercaseTitle.includes('analyzer') || lowercaseTitle.includes('scanner')) {
      title = `AI ${title}`;
    } else if (titleWordsCount === 1) {
      // Append a professional suffix to single word names to make them sound like products
      if (lowercaseTitle.match(/(budget|expense|finance|money)/)) {
        title = `${title} Flow`;
      } else if (lowercaseTitle.match(/(chat|mail|message|talk)/)) {
        title = `${title} Connect`;
      } else if (lowercaseTitle.match(/(fit|run|gym|health|diet)/)) {
        title = `${title} Pro`;
      } else {
        title = `${title} Hub`;
      }
    }
  }

  return title;
}


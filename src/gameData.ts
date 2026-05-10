export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Master';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  difficulty: Difficulty;
  type: 'mcq' | 'input';
  subject?: string;
  topic?: string;
  isDynamic?: boolean;
}

export interface World {
  id: string;
  name: string;
  description: string;
  themeColor: string;
  accentColor: string;
  icon: string;
  questions: Question[];
}

export const GAME_DATA: World[] = [
  {
    id: 'science-core',
    name: 'Science Core 🔬',
    description: 'Master Physics and Chemistry fundamentals.',
    themeColor: 'bg-primary/10',
    accentColor: 'text-primary',
    icon: 'FlaskConical',
    questions: [
      // EASY
      { id: 's1', text: 'Which state of matter has a definite shape and volume?', options: ['Solid', 'Liquid', 'Gas', 'Plasma'], correctAnswer: 'Solid', hint: 'Think of a rock.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'States' },
      { id: 's2', text: 'What is the chemical symbol for Oxygen?', options: ['Ox', 'O', 'O2', 'Og'], correctAnswer: 'O', hint: 'Just one letter.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's3', text: 'Which organ pumps blood in the human body?', options: ['Lungs', 'Brain', 'Heart', 'Stomach'], correctAnswer: 'Heart', hint: 'It beats rhythmically.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Biology' },
      { id: 's4', text: 'What is the primary source of energy for Earth?', options: ['Moon', 'Sun', 'Wind', 'Electricity'], correctAnswer: 'Sun', hint: 'The big star in the sky.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Astronomy' },
      { id: 's_e5', text: 'Which part of the plant is responsible for photosynthesis?', options: ['Roots', 'Stem', 'Leaves', 'Flowers'], correctAnswer: 'Leaves', hint: 'They are usually green.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Biology' },
      { id: 's_e6', text: 'What is the boiling point of water in Fahrenheit?', options: ['100°F', '212°F', '32°F', '0°F'], correctAnswer: '212°F', hint: 'It corresponds to 100°C.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's_e7', text: 'Which planet is known as the "Red Planet"?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 'Mars', hint: 'It has iron oxide on its surface.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Astronomy' },
      { id: 's_e8', text: 'What do we call the path Earth takes around the Sun?', options: ['Circle', 'Orbit', 'Round', 'Cycle'], correctAnswer: 'Orbit', hint: 'It is elliptical.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Astronomy' },
      { id: 's_e9', text: 'Which force pulls objects toward the center of Earth?', options: ['Magnetic', 'Electric', 'Gravity', 'Friction'], correctAnswer: 'Gravity', hint: 'Discovered by Newton.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's_e10', text: 'Which gas do humans breathe out mostly?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], correctAnswer: 'Carbon Dioxide', hint: 'Plants take it in.', difficulty: 'Easy', type: 'mcq', subject: 'Science', topic: 'Biology' },
      { id: 's_dyn_force_easy', text: 'Dynamic Force Calculation', options: [], correctAnswer: '', hint: 'Force = mass x acceleration', difficulty: 'Easy', type: 'mcq', isDynamic: true, subject: 'Science', topic: 'Physics' },
      
      // MEDIUM
      { id: 's5', text: 'What is the SI unit of Force?', options: ['Joule', 'Watt', 'Newton', 'Pascal'], correctAnswer: 'Newton', hint: 'Named after the apple guy.', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's6', text: 'What is the pH of a neutral solution?', options: ['0', '5', '7', '14'], correctAnswer: '7', hint: 'Pure water has this pH.', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's7', text: 'Which gas is needed for photosynthesis?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Helium'], correctAnswer: 'Carbon Dioxide', hint: 'Plants breathe this in.', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Biology' },
      { id: 's_m10', text: 'Which lens is used to correct Myopia?', options: ['Convex', 'Concave', 'Bifocal', 'Cylindrical'], correctAnswer: 'Concave', hint: 'It diverges light rays.', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's_m11', text: 'What is the chemical name of common salt?', options: ['Sodium Chloride', 'Potassium Chloride', 'Sodium Carbonate', 'Magnesium Sulfate'], correctAnswer: 'Sodium Chloride', hint: 'NaCl', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's_m12', text: 'Which acid is present in lemons?', options: ['Acetic Acid', 'Citric Acid', 'Lactic Acid', 'Tartaric Acid'], correctAnswer: 'Citric Acid', hint: 'Found in citrus fruits.', difficulty: 'Medium', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's_dyn_force_med', text: 'Dynamic Force Calculation', options: [], correctAnswer: '', hint: 'Force = mass x acceleration', difficulty: 'Medium', type: 'mcq', isDynamic: true, subject: 'Science', topic: 'Physics' },
      
      // HARD
      { id: 's9', text: 'Calculate the force required to move a 5kg mass with an acceleration of 2 m/s².', options: ['2.5 N', '7 N', '10 N', '25 N'], correctAnswer: '10 N', hint: 'Force = Mass × Acceleration', difficulty: 'Hard', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's10', text: 'Which element has the atomic number 6?', options: ['Hydrogen', 'Carbon', 'Nitrogen', 'Oxygen'], correctAnswer: 'Carbon', hint: 'Key element for life and diamonds.', difficulty: 'Hard', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's11', text: 'The phenomenon of splitting of white light into its constituent colors is?', options: ['Reflection', 'Refraction', 'Dispersion', 'Diffraction'], correctAnswer: 'Dispersion', hint: 'Think of a prism making a rainbow.', difficulty: 'Hard', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's12', text: 'Valency of Magnesium is?', options: ['1', '2', '3', '4'], correctAnswer: '2', hint: 'It belongs to Group 2 of periodic table.', difficulty: 'Hard', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's_h13', text: 'What is the escape velocity of Earth?', options: ['1.1 km/s', '11.2 km/s', '9.8 km/s', '3.0 km/s'], correctAnswer: '11.2 km/s', hint: 'Speed needed to break Earth\'s gravity.', difficulty: 'Hard', type: 'mcq', subject: 'Science', topic: 'Physics' },
      
      // MASTER
      { id: 's13', text: 'An object is placed at 20cm in front of a concave mirror of focal length 10cm. The image is?', options: ['Real and Diminished', 'Virtual and Enlarged', 'Real and Same Size', 'Virtual and Same Size'], correctAnswer: 'Real and Same Size', hint: 'Object is at Center of Curvature (2f).', difficulty: 'Master', type: 'mcq', subject: 'Science', topic: 'Physics' },
      { id: 's14', text: 'Balance: aH2 + bO2 -> cH2O. What are coefficients a, b, c?', options: ['1, 1, 1', '2, 1, 2', '1, 2, 1', '2, 2, 2'], correctAnswer: '2, 1, 2', hint: 'Check number of Oxygen atoms first.', difficulty: 'Master', type: 'mcq', subject: 'Science', topic: 'Chemistry' },
      { id: 's15', text: 'Vector product of two parallel vectors is?', options: ['Maximum', 'Minimum', 'Zero', 'Unity'], correctAnswer: 'Zero', hint: 'sin(0) = ?', difficulty: 'Master', type: 'mcq', subject: 'Science', topic: 'Physics' }
    ]
  },
  {
    id: 'math-peak',
    name: 'Math Peak 🔢',
    description: 'Conquer Algebra and Geometry challenges.',
    themeColor: 'bg-secondary/10',
    accentColor: 'text-secondary',
    icon: 'MountainText',
    questions: [
      // EASY
      { id: 'm1', text: 'If 2x = 10, what is x?', options: ['2', '5', '8', '20'], correctAnswer: '5', hint: 'Divide 10 by 2.', difficulty: 'Easy', type: 'mcq', subject: 'Math', topic: 'Algebra' },
      { id: 'm2', text: 'Area of a square with side 4cm is?', options: ['8 cm²', '12 cm²', '16 cm²', '20 cm²'], correctAnswer: '16 cm²', hint: 'Side × Side', difficulty: 'Easy', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm3', text: 'Sum of angles in a triangle is?', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°', hint: 'Straight line total.', difficulty: 'Easy', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm_dyn_1', text: 'Dynamic Algebra Solver', options: [], correctAnswer: '', hint: 'Solve for x.', difficulty: 'Easy', type: 'mcq', isDynamic: true, subject: 'Math', topic: 'Algebra' },
      { id: 'm_dyn_rect_easy', text: 'Rectangle Area Solver', options: [], correctAnswer: '', hint: 'L x W', difficulty: 'Easy', type: 'mcq', isDynamic: true, subject: 'Math', topic: 'Geometry' },
      
      // MEDIUM
      { id: 'm4', text: 'What is the square root of 625?', options: ['15', '20', '25', '35'], correctAnswer: '25', hint: 'Ends in 5.', difficulty: 'Medium', type: 'mcq', subject: 'Math', topic: 'Arithmetic' },
      { id: 'm5', text: 'Factor of x² - 9?', options: ['(x-3)(x-3)', '(x+3)(x+3)', '(x-3)(x+3)', '(x-9)(x+1)'], correctAnswer: '(x-3)(x+3)', hint: 'a² - b² formula.', difficulty: 'Medium', type: 'mcq', subject: 'Math', topic: 'Algebra' },
      { id: 'm_m8', text: 'If a triangle has sides 3, 4, and 5, it is a?', options: ['Equilateral', 'Isosceles', 'Right-angled', 'Scalene'], correctAnswer: 'Right-angled', hint: '3² + 4² = 5²', difficulty: 'Medium', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm_m9', text: 'Total surface area of a cube with side "a" is?', options: ['4a²', '6a²', 'a³', '12a'], correctAnswer: '6a²', hint: 'Six faces.', difficulty: 'Medium', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm_m10', text: 'Value of Tan 45°?', options: ['0', '1', 'Infinity', '0.5'], correctAnswer: '1', hint: 'Sin 45 / Cos 45', difficulty: 'Medium', type: 'mcq', subject: 'Math', topic: 'Trigonometry' },
      { id: 'm_dyn_rect_med', text: 'Rectangle Area Solver', options: [], correctAnswer: '', hint: 'L x W', difficulty: 'Medium', type: 'mcq', isDynamic: true, subject: 'Math', topic: 'Geometry' },
      
      // HARD
      { id: 'm7', text: 'Volume of a sphere with radius r is?', options: ['4πr²', '4/3 πr³', '2πr', 'πr²'], correctAnswer: '4/3 πr³', hint: 'Three dimensions means r cubed.', difficulty: 'Hard', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm8', text: 'If tangent to a circle is drawn, the angle between radius and tangent is?', options: ['0°', '45°', '90°', '180°'], correctAnswer: '90°', hint: 'Perpendicular.', difficulty: 'Hard', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      { id: 'm9', text: 'Sin 30° + Cos 60° = ?', options: ['0.5', '1', '1.5', '2'], correctAnswer: '1', hint: 'Both are 0.5', difficulty: 'Hard', type: 'mcq', subject: 'Math', topic: 'Trigonometry' },
      { id: 'm_h12', text: 'Length of diagonal of square with side 10?', options: ['10', '14.14', '20', '17.32'], correctAnswer: '14.14', hint: 'Side x √2', difficulty: 'Hard', type: 'mcq', subject: 'Math', topic: 'Geometry' },
      
      // MASTER
      { id: 'm10', text: 'Discriminant of 2x² - 4x + 3 = 0 is?', options: ['-8', '8', '40', '-40'], correctAnswer: '-8', hint: 'b² - 4ac', difficulty: 'Master', type: 'mcq', subject: 'Math', topic: 'Algebra' },
      { id: 'm11', text: 'Which is a solution to x² + 5x + 6 = 0?', options: ['1', '2', '-2', '-1'], correctAnswer: '-2', hint: '(x+2)(x+3) = 0', difficulty: 'Master', type: 'mcq', subject: 'Math', topic: 'Algebra' }
    ]
  },
  {
    id: 'logic-island',
    name: 'Logic Island 🧩',
    description: 'Solve patterns, sequences, and puzzles.',
    themeColor: 'bg-accent/10',
    accentColor: 'text-accent',
    icon: 'BrainCircuit',
    questions: [
      // EASY
      { id: 'l1', text: 'Next in series: 2, 4, 6, 8, ...', options: ['9', '10', '11', '12'], correctAnswer: '10', hint: 'Even numbers.', difficulty: 'Easy', type: 'mcq', subject: 'Logic', topic: 'Sequences' },
      { id: 'l2', text: 'A is taller than B. B is taller than C. Who is tallest?', options: ['A', 'B', 'C', 'Equal'], correctAnswer: 'A', hint: 'Follow the height chain.', difficulty: 'Easy', type: 'mcq', subject: 'Logic', topic: 'Relative' },
      { id: 'l_e9', text: 'Which word does NOT belong?', options: ['Apple', 'Banana', 'Carrot', 'Orange'], correctAnswer: 'Carrot', hint: 'Others are fruits.', difficulty: 'Easy', type: 'mcq', subject: 'Logic', topic: 'Classification' },
      
      // MEDIUM
      { id: 'l3', text: 'If CAT is 24 (C=3, A=1, T=20), what is DOG?', options: ['23', '26', '30', '35'], correctAnswer: '26', hint: 'Sum the alphabet positions.', difficulty: 'Medium', type: 'mcq', subject: 'Logic', topic: 'Coding' },
      { id: 'l_m5', text: 'If 1st January is Friday, what day is 15th January?', options: ['Thursday', 'Friday', 'Saturday', 'Sunday'], correctAnswer: 'Friday', hint: 'Add exactly two weeks.', difficulty: 'Medium', type: 'mcq', subject: 'Logic', topic: 'Calendar' },
      { id: 'l_m6', text: 'Find the odd one out: 64, 81, 100, 120', options: ['64', '81', '100', '120'], correctAnswer: '120', hint: 'Others are perfect squares.', difficulty: 'Medium', type: 'mcq', subject: 'Logic', topic: 'Series' },
      { id: 'l_m7', text: 'North is to South as West is to?', options: ['East', 'North-West', 'South-West', 'Top'], correctAnswer: 'East', hint: 'Opposite direction.', difficulty: 'Medium', type: 'mcq', subject: 'Logic', topic: 'Analogy' },
      { id: 'l_dyn_1', text: 'Dynamic Number Sequence', options: [], correctAnswer: '', hint: 'Find the pattern.', difficulty: 'Medium', type: 'mcq', isDynamic: true, subject: 'Logic', topic: 'Sequences' },
      
      // HARD
      { id: 'l5', text: 'Pointing to a photo, Raj said, "He is my son\'s father." Who is in the photo?', options: ['Raj', 'Raj\'s Father', 'Raj\'s Son', 'Raj\'s Brother'], correctAnswer: 'Raj', hint: 'Who is the father of Raj\'s son?', difficulty: 'Hard', type: 'mcq', subject: 'Logic', topic: 'Relations' },
      { id: 'l6', text: 'How many times do the hands of a clock overlap in 12 hours?', options: ['10', '11', '12', '13'], correctAnswer: '11', hint: 'Between 11 and 1 they overlap once.', difficulty: 'Hard', type: 'mcq', subject: 'Logic', topic: 'Clock' },
      { id: 'l_h10', text: 'If "BOOK" is 43, what is "PEN"?', options: ['35', '40', '42', '45'], correctAnswer: '35', hint: 'Sum the positions.', difficulty: 'Hard', type: 'mcq', subject: 'Logic', topic: 'Coding' },
      
      // MASTER
      { id: 'l7', text: 'If "STARK" is coded as "LBFXQ", how is "CHINU" coded?', options: ['PKVBH', 'JPVCH', 'LKVBH', 'PKUCH'], correctAnswer: 'PKVBH', hint: 'Shift alphabet by constant factor.', difficulty: 'Master', type: 'mcq', subject: 'Logic', topic: 'Coding' },
      { id: 'l8', text: 'Find the next: 1, 1, 2, 3, 5, 8, ...', options: ['10', '12', '13', '15'], correctAnswer: '13', hint: 'Fibonacci sequence.', difficulty: 'Master', type: 'mcq', subject: 'Logic', topic: 'Sequences' }
    ]
  },
  {
    id: 'geo-explorer',
    name: 'Geo Explorer 🌍',
    description: 'Continents, capitals, and natural wonders.',
    themeColor: 'bg-green-500/10',
    accentColor: 'text-green-600',
    icon: 'Globe',
    questions: [
      { id: 'g1', text: 'What is the largest continent?', options: ['Asia', 'Africa', 'Europe', 'America'], correctAnswer: 'Asia', hint: 'It has the highest population too.', difficulty: 'Easy', type: 'mcq', subject: 'Geography', topic: 'Continents' },
      { id: 'g2', text: 'Which is the longest river in the world?', options: ['Nile', 'Amazon', 'Ganga', 'Mississippi'], correctAnswer: 'Nile', hint: 'Flows through Egypt.', difficulty: 'Medium', type: 'mcq', subject: 'Geography', topic: 'Rivers' },
      { id: 'g3', text: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Rome'], correctAnswer: 'Paris', hint: 'City of Lights.', difficulty: 'Easy', type: 'mcq', subject: 'Geography', topic: 'Capitals' },
      { id: 'g_e4', text: 'Which country has the largest area?', options: ['China', 'USA', 'Russia', 'Canada'], correctAnswer: 'Russia', hint: 'Spans 11 time zones.', difficulty: 'Easy', type: 'mcq', subject: 'Geography', topic: 'Countries' },
      { id: 'g_m5', text: 'Which mountain is the highest in the world?', options: ['K2', 'Mount Everest', 'Kangchenjunga', 'Lhotse'], correctAnswer: 'Mount Everest', hint: 'In the Himalayas.', difficulty: 'Medium', type: 'mcq', subject: 'Geography', topic: 'Mountains' },
      { id: 'g_h6', text: 'Which is the smallest country in the world?', options: ['Monaco', 'San Marino', 'Vatican City', 'Malta'], correctAnswer: 'Vatican City', hint: 'Located inside Rome.', difficulty: 'Hard', type: 'mcq', subject: 'Geography', topic: 'Countries' }
    ]
  },
  {
    id: 'puzzle-palace',
    name: 'Puzzle Palace 🏯',
    description: 'Mind-bending riddles and mystery logic.',
    themeColor: 'bg-purple-500/10',
    accentColor: 'text-purple-600',
    icon: 'Trophy',
    questions: [
      { id: 'p1', text: 'What has to be broken before you can use it?', options: ['Egg', 'Lock', 'Window', 'Record'], correctAnswer: 'Egg', hint: 'You eat it.', difficulty: 'Easy', type: 'mcq', subject: 'Puzzle', topic: 'Riddle' },
      { id: 'p2', text: 'What has one eye but can\'t see?', options: ['Needle', 'Cyclops', 'Storm', 'Potato'], correctAnswer: 'Needle', hint: 'Used for sewing.', difficulty: 'Easy', type: 'mcq', subject: 'Puzzle', topic: 'Riddle' },
      { id: 'p_m3', text: 'I follow you all day long, but when the night comes, I am gone. What am I?', options: ['Sun', 'Moon', 'Shadow', 'Dream'], correctAnswer: 'Shadow', hint: 'Light creates me.', difficulty: 'Medium', type: 'mcq', subject: 'Puzzle', topic: 'Riddle' },
      { id: 'p_h4', text: 'The more of this there is, the less you see. What is it?', options: ['Mist', 'Darkness', 'Light', 'Rain'], correctAnswer: 'Darkness', hint: 'Opposite of light.', difficulty: 'Hard', type: 'mcq', subject: 'Puzzle', topic: 'Riddle' }
    ]
  },
  {
    id: 'marathon',
    name: 'Marathon 🏃‍♂️',
    description: 'The ultimate mix of all subjects!',
    themeColor: 'bg-yellow-500/10',
    accentColor: 'text-yellow-600',
    icon: 'Trophy',
    questions: [] // Populated dynamically in App.tsx
  }
];


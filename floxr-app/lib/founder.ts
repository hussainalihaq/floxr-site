/**
 * EVERYTHING THE FOUNDER MUST SUPPLY.
 *
 * A value starting with "[" is a placeholder and shows highlighted on the site.
 * Replace it with a true answer in plain English. Do not launch while any remain.
 */
export const FOUNDER = {
  postalAddress: '[Postal address in Lahore]',

  // Questions
  whoChecks: '[Name and relevant experience of the person at Floxr who checks each file]',
  workingHours: '[Hours you can be reached, in US Eastern time]',
  fileAccess: '[Who at Floxr can open client files]',
  fileRetention: '[How long files are kept before they are deleted]',
  aiUse: '[Whether AI tools are used on client files, and which ones]',
  architectChanges: '[How many rounds of changes are included, and how quickly you return them]',

  // Privacy page
  legalName: '[Registered business name]',
  storageProvider: '[File storage provider and region]',
  privacyDate: '[Date this policy takes effect]',
};

export const TEAM = [
  { name: '[Founder name]', role: '[Role]', bio: '[One or two true sentences about relevant experience]', photo: null as string | null },
  { name: '[Team member name]', role: '[Role]', bio: '[One or two true sentences about relevant experience]', photo: null as string | null },
];

/**
 * THE SAMPLE. Section numbers and titles below are standard CSI MasterFormat
 * ones, but the rows are NOT from a real project book yet. Replace them with the
 * real sample, add the project book's name, then set `isReal` to true. Until
 * then the site says the rows are placeholders.
 */
export const SAMPLE = {
  isReal: false,
  label: 'Sample made from a public project book. Not a client project.',
  placeholderLabel: 'Placeholder rows. The real sample goes here before launch.',
  rows: [
    { document: 'Rooftop unit product data', section: '23 74 00', title: 'Packaged Outdoor HVAC Equipment', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Rooftop unit warranty', section: '23 74 00', title: 'Packaged Outdoor HVAC Equipment', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Ductwork shop drawings', section: '23 31 00', title: 'HVAC Ducts and Casings', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Grille and diffuser schedule', section: '23 37 00', title: 'Air Outlets and Inlets', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Insulation product data', section: '23 07 00', title: 'HVAC Insulation', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Controls wiring diagrams', section: '23 09 00', title: 'Instrumentation and Control for HVAC', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Air balancing report', section: '23 05 93', title: 'Testing, Adjusting, and Balancing for HVAC', paragraph: '[Para.]', page: '[Page]' },
    { document: 'Operation and maintenance manuals', section: '01 78 23', title: 'Operation and Maintenance Data', paragraph: '[Para.]', page: '[Page]' },
  ],
};

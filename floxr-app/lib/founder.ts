/**
 * EVERYTHING THE FOUNDER MUST SUPPLY.
 *
 * A value starting with "[" is a placeholder. Previews show it highlighted; the
 * live site leaves it out. Replace each one with a true answer in plain English.
 */
export const FOUNDER = {
  postalAddress: '[Street address and postal code]',

  // Questions
  whoChecks: '[Name and relevant experience of the person at Floxr who checks each file]',
  workingHours: '[days and hours, in US Eastern time]',
  fileAccess: '[Who at Floxr can open client files]',
  fileRetention: '[How long files are kept before they are deleted]',
  aiUse: '[Whether the software that reads project books uses AI, and which company runs it]',
  architectChanges: '[How many rounds of changes are included, and how quickly you return them]',

  // Privacy page
  legalName: '[Registered business name]',
  storageProvider: '[File storage provider and region]',
  privacyDate: '[Date this policy takes effect]',
};

/**
 * THE SAMPLE. These rows are examples that show the format. They are NOT from a
 * real project book. Replace them with the real sample, then set `isReal` to
 * true so the label changes with them.
 */
export const SAMPLE = {
  isReal: false,
  label: 'Sample made from a public project book. Not a client project.',
  exampleLabel: 'Example rows that show the format. Not from a real project.',
  rows: [
    { document: 'Rooftop unit product data', section: '23 74 00', title: 'Packaged Outdoor HVAC Equipment', paragraph: '1.3 A', page: '612' },
    { document: 'Compressor warranty', section: '23 74 00', title: 'Packaged Outdoor HVAC Equipment', paragraph: '1.4 B', page: '612' },
    { document: 'Duct shop drawings', section: '23 31 00', title: 'HVAC Ducts and Casings', paragraph: '1.3 B', page: '641' },
    { document: 'Diffuser schedule', section: '23 37 00', title: 'Air Outlets and Inlets', paragraph: '1.3 C', page: '655' },
    { document: 'Duct insulation data', section: '23 07 00', title: 'HVAC Insulation', paragraph: '1.3 A', page: '587' },
    { document: 'Controls wiring diagrams', section: '23 09 00', title: 'Instrumentation and Control for HVAC', paragraph: '1.4 B', page: '688' },
    { document: 'Balancing report', section: '23 05 93', title: 'Testing, Adjusting, and Balancing for HVAC', paragraph: '1.5 A', page: '574' },
    { document: 'Operation and maintenance manuals', section: '01 78 23', title: 'Operation and Maintenance Data', paragraph: '1.4 A', page: '203' },
  ],
};

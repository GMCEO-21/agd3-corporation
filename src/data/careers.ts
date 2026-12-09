// Open positions in "Careers". Each role opens to show its details and an Apply button
// that starts an email to the company with the role in the subject line.
export interface Job {
  title: string;
  status: string;
  summary: string;
  duties: string[];
  qualifications: string[];
}

export const JOBS: Job[] = [
  {
    title: 'Documentation Officer',
    status: 'Now hiring',
    summary: 'Prepares and keeps track of buyer and property documents from reservation to title transfer.',
    duties: [
      'Prepare and process buyer documents such as reservation agreements, contracts and deeds of sale',
      'Process housing loan requirements for Pag-IBIG, NHMFC and bank financing',
      'Follow up title transfers and tax declarations with government offices',
      'Keep buyer files and records complete, organized and up to date',
      'Coordinate with buyers, the sales team and government agencies',
    ],
    qualifications: [
      'Graduate of a business, legal management or related course',
      'Experience in real estate documentation or housing loan processing is an advantage',
      'Detail-oriented, organized and good with paperwork',
    ],
  },
  {
    title: 'Collection Officer',
    status: 'Now hiring',
    summary: 'Monitors buyer accounts and makes sure payments are collected on time.',
    duties: [
      'Monitor buyer accounts, equity and monthly payments',
      'Send payment reminders and statements of account',
      'Follow up overdue accounts professionally and courteously',
      'Record payments and prepare collection reports',
      'Coordinate with the documentation and finance teams',
    ],
    qualifications: [
      'Graduate of accounting, finance, business or a related course',
      'Experience in collections is an advantage',
      'Good communication skills, patient and organized',
    ],
  },
  {
    title: 'Risk Officer',
    status: 'Now hiring',
    summary: 'Helps protect the company by reviewing buyer, financial and operational risks.',
    duties: [
      'Review buyer applications and check income and supporting documents',
      'Monitor delinquent accounts and overall account risk',
      'Check that contracts and processes follow company policies and housing regulations',
      'Identify risks in operations and projects and recommend controls',
      'Prepare risk reports for management',
    ],
    qualifications: [
      'Graduate of finance, accounting, business or legal management',
      'Experience in credit, risk or compliance is an advantage',
      'Analytical, careful and able to keep information confidential',
    ],
  },
  {
    title: 'Executive Assistant',
    status: 'Now hiring',
    summary: 'Supports the Chairman and management in running day-to-day company affairs.',
    duties: [
      'Manage schedules, meetings and correspondence for management',
      'Prepare reports, presentations and meeting notes',
      'Coordinate with departments, clients and partners',
      'Arrange site visits and travel when needed',
      'Handle confidential information with discretion',
    ],
    qualifications: [
      'College graduate of any business-related course',
      'Experience as an executive or administrative assistant is an advantage',
      'Excellent communication skills in English, Filipino and Cebuano',
      'Organized, proactive and comfortable with computers and office tools',
    ],
  },
];

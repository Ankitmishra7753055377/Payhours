export interface ToolDefinition {
  path: string;
  navLabel: string;
  name: string;
  oneLine: string;
  titleTag: string;
  metaDescription: string;
}

export interface PageMeta {
  path: string;
  titleTag: string;
  metaDescription: string;
}

export const TOOLS: ToolDefinition[] = [
  {
    path: '/time-card-calculator',
    navLabel: 'Time Card',
    name: 'Time Card Calculator',
    oneLine: 'Calculate weekly work hours, unpaid breaks, overtime, and gross pay from clock-in and clock-out times.',
    titleTag: 'Time Card Calculator — Work Hours & Pay | PayHours',
    metaDescription:
      'Free time card calculator: enter clock-in, clock-out and break times for each day to get total work hours, overtime and gross pay instantly.',
  },
  {
    path: '/overtime-pay-calculator',
    navLabel: 'Overtime Pay',
    name: 'Overtime Pay Calculator',
    oneLine: 'Find your time-and-a-half or double-time overtime rate, regular pay, and total gross pay.',
    titleTag: 'Overtime Pay Calculator — Time and a Half | PayHours',
    metaDescription:
      'Calculate overtime pay free: enter your hourly rate, regular and overtime hours to see time-and-a-half or double-time pay instantly.',
  },
  {
    path: '/salary-to-hourly-calculator',
    navLabel: 'Salary to Hourly',
    name: 'Salary to Hourly Converter',
    oneLine: 'Convert annual salary to hourly pay or hourly wage to yearly salary with weekly, biweekly, and monthly breakdowns.',
    titleTag: 'Salary to Hourly Converter — Free Calculator | PayHours',
    metaDescription:
      'Convert annual salary to hourly pay, or hourly wage to yearly salary. Free converter with weekly, biweekly and monthly breakdown.',
  },
  {
    path: '/paycheck-calculator',
    navLabel: 'Paycheck',
    name: 'Paycheck Estimator',
    oneLine: 'Estimate gross pay, tax and benefit deductions, and take-home pay for weekly, biweekly, semi-monthly, or monthly schedules.',
    titleTag: 'Paycheck Calculator — Estimate Your Take-Home Pay | PayHours',
    metaDescription:
      'Free paycheck estimator: calculate gross pay, estimated deductions and take-home pay for weekly, biweekly or monthly pay schedules.',
  },
  {
    path: '/hours-to-decimal-converter',
    navLabel: 'Hours to Decimal',
    name: 'Hours to Decimal Converter',
    oneLine: 'Convert hours and minutes to decimal hours and back, complete with a 1-to-60 minute conversion chart.',
    titleTag: 'Hours to Decimal Converter — Time Conversion Chart | PayHours',
    metaDescription:
      'Convert hours and minutes to decimal hours and back, with a full minutes-to-decimal conversion chart for payroll and timesheets.',
  },
  {
    path: '/mileage-calculator',
    navLabel: 'Mileage',
    name: 'Mileage Calculator',
    oneLine: 'Estimate mileage reimbursement or deduction using miles driven, trips, and the IRS standard mileage rate.',
    titleTag: 'Mileage Calculator — IRS Rate Reimbursement | PayHours',
    metaDescription:
      'Free mileage calculator: enter miles driven and the IRS standard mileage rate to estimate your mileage reimbursement or deduction.',
  },
];

export const STATIC_PAGES: Record<string, PageMeta & { label: string }> = {
  home: {
    path: '/',
    label: 'Home',
    titleTag: 'PayHours — Free Work Hours & Pay Calculators',
    metaDescription:
      'Free online calculators for US workers: time card calculator, overtime pay, salary to hourly converter, paycheck estimator, hours to decimal and mileage calculator. No sign-up, 100% private.',
  },
  about: {
    path: '/about',
    label: 'About',
    titleTag: 'About | PayHours',
    metaDescription:
      'About PayHours: free browser-based work hours and pay calculators built for US workers with zero sign-up.',
  },
  contact: {
    path: '/contact',
    label: 'Contact',
    titleTag: 'Contact | PayHours',
    metaDescription:
      'Contact PayHours by email or send a message using our contact form.',
  },
  privacy: {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    titleTag: 'Privacy Policy | PayHours',
    metaDescription:
      'PayHours privacy policy: no accounts, no personal data collected or stored, and all calculations happen locally in your browser.',
  },
  terms: {
    path: '/terms-and-conditions',
    label: 'Terms & Conditions',
    titleTag: 'Terms and Conditions | PayHours',
    metaDescription:
      'Terms and conditions for using PayHours free online work hours and pay calculators.',
  },
  disclaimer: {
    path: '/disclaimer',
    label: 'Disclaimer',
    titleTag: 'Disclaimer | PayHours',
    metaDescription:
      'Disclaimer for PayHours: all calculators provide estimates only and are not tax, legal, or financial advice.',
  },
};

export const CONTACT_EMAIL = 'ankitmishra555kalu@gmail.com';

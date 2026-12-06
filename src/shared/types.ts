export enum EFeature {
  ONBOARDING = 'Onboarding',
  ONBOARDINGCARDS = 'OnboardingCards',
  CARDS = 'Cards',
  WALLETS = 'Wallets',
  INVOICES = 'Invoices',
  INVOICES_PSP = 'InvoicesPsp',
  INVOICES_TOWALLET = 'InvoiceToWallet',
  TEAM_MANAGEMENT = 'TeamManagement',
  TEAMCARDS_MANAGEMENT = 'TeamCardsManagement',
}

export enum EFeatureStatus {
  DISABLED = 'Disabled',
  ENABLED = 'Enabled',
  ENABLED_TRIAL = 'EnabledTrial',
  UNPAID_OFF = 'UnpaidOff',
  TRIAL_ENDED = 'TrialEnded',
}

export enum ERole {
  NO_COMPANY = 'NoCompany',
  SOLE_FOUNDER = 'SoleFounder',
  CO_FOUNDER = 'CoFounder',
  INVERSTOR = 'Investor',
  EMPLOYEE = 'Employee',
  FREE_LANCER = 'Freelancer',
  SHARE_HOLDER = 'Shareholder',
}

export interface IObProcessPersonState {
  ObProcessGuid: string;
  ObProcessPersonGuid: string;
  PersonRoleInBusiness: ERole;
  ObProcessPersonRole: string;
  ProgressPercentage: number;
  ApplicationStatus: string;
  KycProcessStatus: string;
  PersonGuid: string;
  BusinessGuid: string;
  CountryCode: string;
  OnboardingType: string;
  OnBoardingLevelGuid: string;
}

export enum EBusinessPersonStatus {
  UNKNOWN = 'Unknown',
  INVITED = 'Invited',
  REJECTED = 'Rejected',
  REJECTEDBYTIMEOUT = 'RejectedByTimeout',
  SUSPENDED = 'Suspended',
  ACTIVE = 'Active',
  ACTIVEUPDATEREQUIRED = 'ActiveUpdateRequired',
  ARCHIVED = 'Archived',
  TERMINATED = 'Terminated',
  CLOSED = 'Closed',
}

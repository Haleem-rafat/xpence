/* Personal Information */

export interface SignInInvitation {
  SignInInvitationGuid: string;
  ValidToDateTimeOffset: string;
  SentDateTimeOffset: string;
}

export interface BankAccount {
  bankAccountGuid: string;
  number: string;
  bankName: string;
  swiftCode: string;
  iban: string;
  countryCode: string;
  branchName?: string;
}

export interface IPersonalInformationAPI {
  personGuid: string;
  userAccountGuid: string;
  personStatus: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  emailAddress: string;
  phoneNumber: string;
  dateOfBirth: string;
  placeOfBirthCountryCode?: string;
  ownershipPercentage: number;
  linkedInProfile?: string;
  residenceAddressLine1: string;
  residenceAddressLine2?: string;
  residenceAddressCity: string;
  residenceCountryCode: string;
  residenceAddressPostCode?: string;
  residenceAddressState?: string;
  countryIdNumber?: number;
  countryIdExpDate?: string;
  isUsaCitizen?: boolean;
  placeOfBirthCity?: string;
  gender: string;
  fatcaDateOfBirth?: string;
  fatcaBirthCity?: string;
  fatcaBirthCountryCode?: string;
  acceptedLicenseAgreementVersion?: number;
  checkStatus?: string;
  riskLevel?: string;
  obProcessPersonRole: string;
  personRoleInBusiness: string;
  nationalityCountries: string[];
  signInInvitations?: SignInInvitation[];
  code?: string;
  personIdentityCode?: string;
  personPosition?: string;
  xPersonCode: string;
  businessPersonCreatedOn: string;
  createdOn: string;
  lastUpdatedOn: string;
}

export interface ICompanyInformationAPI {
  businessName: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  addressCity: string;
  businessInCountryCode: string;
  addressPostCode: string;
  taxNumber: string;
  email?: string;
  phone: string;
  isVatPayer: boolean;
  bankAccounts: BankAccount[];
}

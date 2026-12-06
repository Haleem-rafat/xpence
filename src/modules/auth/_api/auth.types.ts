import { EFeature, ERole, EBusinessPersonStatus } from 'shared/types';

export interface IUserInfo {
  Features: EFeature[];
  BusinessAllowances: EFeature[];
  RoleInBusiness: ERole;
  BusinessPersonStatus: EBusinessPersonStatus;
  IsCardsOnboardingTokenExpired: boolean;
}

export interface IOtpRequest {
  Email: string;
  PasswordEncrypted: string;
  PublicKey: string;
}

export interface IOtpResponse {
  LoginToken: string;
  LoginTokenExpiration: number;
  AttemptsLeft: number;
  Last4DigitsPhoneNumber: string;
}

export interface ILoginRequest {
  Otp: string;
  LoginToken: string;
}

export interface ILoginResponse {
  AccessToken: string;
  AccessTokenExpiration: number;
  RefreshToken: string;
  RefreshTokenExpiration: number;
  UserInfo: IUserInfo;
}

export interface IRefreshTokenRequest {
  SelectedBusinessId: string;
  RefreshToken: string;
  signal: AbortSignal;
}

export interface IRefreshTokenResponse {
  AccessToken: string;
  AccessTokenExpiration: number;
  RefreshToken: string;
  RefreshTokenExpiration: number;
  UserInfo: IUserInfo;
}

export interface IDiscoveryResponse {
  color: string;
  name: string;
  publicKey: string[];
  uri: string;
}

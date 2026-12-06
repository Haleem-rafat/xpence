import { api, EAPI } from 'api';

export const getPersonalInformation = async () =>
  api.get(EAPI.AUTHV1 + 'Person/GetMyPersonDetails');

export const getCompanyInformation = async () =>
  api.get(EAPI.AUTHV1 + 'Businesses/GetMyBusinessMobile');

export const uploadPersonPhoto = async (formData: FormData) =>
  api.put(EAPI.AUTHV1 + 'Person/PutMyPersonPhoto', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const uploadCompanyPhoto = async (formData: FormData) =>
  api.post(EAPI.AUTHV1 + 'Businesses/UploadMyCompanyLogo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

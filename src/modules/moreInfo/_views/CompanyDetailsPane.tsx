import { EAPI } from 'api';
import classNames from 'classnames';
import { H1, H3, Icon, IconProps } from 'components';
import InfoHeroContainer, {
  InfoHeroContainerLoading,
} from 'components/InfoHeroContainer/InfoHeroContainer';
import UploadPhotoModal from 'components/UploadPhotoModal/UploadPhotoModal';
import { useState } from 'react';
import { Info, Photo } from '../_api';
import InfoCard, { InfoCardLoading } from '../_components/InfoCard/InfoCard';
import { buildCompanyInfoArray, IInfoDataCard } from '../_utils/infoMaps';

const CompanyDetailsPane = () => {
  const { mutate } = Photo.useUploadCompanyLogo();

  const [infoData, setInfoData] = useState<IInfoDataCard[]>([]);
  const [visible, setVisible] = useState<boolean>(false);

  const toggleVisible = () => {
    setVisible(!visible);
  };

  const updatePhotoHandler = () => {
    setVisible(!visible);
  };

  const {
    data: companyInfo,
    isLoading,
    isError,
  } = Info.useGetCompanyInformation({
    onSuccess: data => {
      setInfoData(buildCompanyInfoArray(data).filter(item => item.detail));
    },
  });

  if (isError) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <H1>Something went wrong</H1>
      </div>
    );
  }

  if (isLoading) {
    return (
      <>
        <InfoHeroContainerLoading />
        <div className="grid grid-cols-1 grid-rows-3 gap-4 gap-x-10 p-4 lg:grid-flow-col lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
            <hr />
          </div>
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
            <hr />
          </div>
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
          </div>
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
            <hr />
          </div>
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
            <hr />
          </div>
          <div className="flex flex-col gap-4">
            <InfoCardLoading />
          </div>
        </div>
      </>
    );
  }

  const dividedRowsLength = Math.ceil(infoData.length / 2);
  const InfoGridStyle = {
    gridTemplateRows: `repeat(${dividedRowsLength}, minmax(0, 1fr))`,
  };

  return (
    <>
      <InfoHeroContainer
        updatePhotoHandler={updatePhotoHandler}
        imgURL={EAPI.AUTHV1 + 'Businesses/GetMyCompanyLogo'}
        name={`${companyInfo?.businessName}`}
        avatarId={companyInfo.id}>
        <div className="flex flex-row items-center gap-1 divide-x">
          <H3>{companyInfo?.businessName}</H3>
        </div>
      </InfoHeroContainer>

      <div
        className="grid grid-cols-1 gap-4 gap-x-10 p-4 lg:grid-flow-col lg:grid-cols-2"
        style={InfoGridStyle}>
        {infoData.map(({ title, detail, iconName }, idx) => (
          <div key={title} className="flex flex-col gap-4">
            <hr
              className={classNames({
                'lg:hidden': idx < 1 || idx === dividedRowsLength,
                hidden: idx < 1,
              })}
            />
            <InfoCard
              key={title}
              icon={
                <Icon name={iconName as IconProps['name']} className="text-secondary-space-blue" />
              }
              title={title}
              detail={`${detail}`}
            />
          </div>
        ))}
      </div>

      <UploadPhotoModal
        uploadPhotoApi={mutate}
        visible={visible}
        toggleVisible={toggleVisible}
        currentImg={EAPI.AUTHV1 + 'Businesses/GetMyCompanyLogo'}
      />
    </>
  );
};
export default CompanyDetailsPane;

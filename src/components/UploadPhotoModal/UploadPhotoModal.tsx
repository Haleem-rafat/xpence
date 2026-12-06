import type { UseMutateFunction } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { Button as CustomButton, ErrorSnackbar, H2 } from 'components';
import { getImageSrc } from 'helpers/imageProcessing/getImageSrc';
import { useEffect, useRef, useState } from 'react';
import { Button, Modal } from 'react-daisyui';
import IconBtn from './IconBtn';

interface UploadPhotoModal {
  currentImg: string;
  visible: boolean;
  toggleVisible: () => void;
  uploadPhotoApi: UseMutateFunction<AxiosResponse<any, any>, unknown, File, unknown>;
}

const UploadPhotoModal: React.FC<UploadPhotoModal> = ({
  currentImg,
  uploadPhotoApi,
  visible,
  toggleVisible,
}) => {
  let imgObjURL: string;

  const imageInputRef = useRef<HTMLInputElement>(null);
  const [imageData, setImageData] = useState<string>();
  const [imageFile, setImageFile] = useState<File>();
  const [btnDisabled, setBtnDisabled] = useState<boolean>(false);
  const [viewLargeImage, setLargeImage] = useState(false);

  const submitPhotoHandler = () => {
    if (!imageFile) return;

    setBtnDisabled(true);

    uploadPhotoApi(imageFile, {
      onSettled: () => {
        setTimeout(() => {
          setBtnDisabled(false);
        }, 1000);
      },

      onSuccess: () => {
        toggleVisible();
      },
    });
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile || !selectedFile.type.startsWith('image/')) {
      ErrorSnackbar('Wrong image format');
      return;
    }

    setImageFile(selectedFile);
    setImageData(URL.createObjectURL(selectedFile));
  };

  useEffect(() => {
    if (visible) {
      getImageSrc(currentImg, e => {
        imgObjURL = (e.currentTarget as HTMLImageElement).src;
        setImageData(imgObjURL);
      });
    }

    return () => {
      URL.revokeObjectURL(imgObjURL);
      imageData && URL.revokeObjectURL(imageData);
    };
  }, [visible]);

  return (
    <>
      <Modal
        open={visible}
        onClickBackdrop={toggleVisible}
        className="w-[40%] min-w-fit rounded-lg">
        <Modal.Header className="flex w-full flex-row items-center justify-between">
          <H2 className="text-primary-purple-active">Upload profile photo</H2>
          <Button
            size="sm"
            shape="circle"
            color="ghost"
            className="border-none"
            onClick={toggleVisible}>
            ✕
          </Button>
        </Modal.Header>

        <Modal.Body className="relative flex flex-col items-center justify-between gap-6">
          <div
            className="relative h-[420px] w-[420px] cursor-pointer overflow-hidden rounded-lg shadow"
            onClick={e => {
              imageInputRef.current?.click();
            }}>
            <div className="absolute bottom-0 right-0 left-0 flex w-full flex-row items-center justify-end gap-2 p-4">
              <IconBtn
                name="min-max"
                iconClassName="p-1"
                onClick={e => {
                  e.stopPropagation();
                  setLargeImage(true);
                }}
              />
            </div>
            <input
              ref={imageInputRef}
              hidden
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
            />
            <img
              src={imageData}
              className="h-full max-h-full w-full max-w-full bg-gray-light object-contain"
            />
          </div>
          <CustomButton
            disabled={btnDisabled}
            variant="primary"
            fullWidth
            size="large"
            onClick={submitPhotoHandler}>
            Upload Image
          </CustomButton>
        </Modal.Body>
      </Modal>
      <Modal
        className="!m-0 h-auto max-h-[80%] w-fit max-w-[80%] !p-0"
        open={viewLargeImage}
        onClickBackdrop={() => setLargeImage(false)}>
        <img src={imageData} className="max-h-full max-w-full" />
      </Modal>
    </>
  );
};

export default UploadPhotoModal;

import { useState } from 'react';
import { Icon, Button } from 'components';
import { UseMutationResult } from '@tanstack/react-query';
import { ClipLoader } from 'react-spinners';

interface ThumbnailProps {
  mimeType: string;
  fileId: string;
  thumbnail: string;
  onDeleteAttachment?: UseMutationResult<unknown, unknown, string, unknown> | undefined;
  onShowAttachment?: UseMutationResult<unknown, unknown, string, unknown> | undefined;
  size?: 'small' | 'large';
  readOnly?: boolean;
  file?: string;
}

export const Thumbnail: React.FC<ThumbnailProps> = ({
  mimeType,
  fileId,
  thumbnail,
  onDeleteAttachment,
  onShowAttachment,
  file,
  size = 'small',
  readOnly = false,
}) => {
  const [onHover, setOnHover] = useState<boolean>(false);

  const { mutate: deleteAttachment, isLoading: isDeletingAttachment } = onDeleteAttachment || {};
  const { mutate: showAttachment } = onShowAttachment || {};

  const image = `data:${mimeType};base64,${thumbnail}`;
  let containerClasses = '';
  let imageDimensions = { width: '0px', height: '0px' };
  switch (size) {
    case 'small':
      containerClasses = 'w-[90px] h-[100px]';
      imageDimensions = { width: '70px', height: '100px' };
      break;
    case 'large':
      containerClasses = 'w-[111px] h-[140px]';
      imageDimensions = { width: '100px', height: '120px' };
      break;
  }

  const handleDeleteAttachment = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    if (deleteAttachment) deleteAttachment(fileId);
  };

  const handleShowAttachment = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    if (showAttachment) showAttachment(fileId);
    if (file) {
      const src = `data:${mimeType};base64,${file}`;
      const win = window.open();
      win?.document?.write(
        `<iframe src="${src}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`,
      );
    }
  };

  return (
    <div
      className={`relative flex items-center justify-center rounded-md border-[1px] border-gray-600 ${containerClasses}`}
      onMouseOver={() => setOnHover(true)}
      onMouseLeave={() => setOnHover(false)}>
      {onHover && (
        <div
          className="absolute flex h-full w-full cursor-pointer flex-col justify-between rounded-md bg-primary-purple-hover/80"
          onClick={handleShowAttachment}>
          {!readOnly &&
            (isDeletingAttachment ? (
              <ClipLoader color="white" className="!gap-0 self-end" />
            ) : (
              <Button
                className="!gap-0 self-end px-2 pt-2 !text-white"
                variant="primary"
                size="small"
                startIcon="delete"
                children=""
                onClick={handleDeleteAttachment}
              />
            ))}
          <Button
            className="mx-[3px] mb-3 mt-auto !gap-0 !p-0 text-sm !text-white"
            variant="primary"
            size="small"
            startIcon="show"
            onClick={handleShowAttachment}>
            Full View
          </Button>
        </div>
      )}
      <img
        alt=""
        src={image}
        className="rounded-sm"
        width={imageDimensions.width}
        height={imageDimensions.height}
      />
    </div>
  );
};

interface AddThumbnailProps {
  onClick: () => void;
  size: 'small' | 'large';
}

export const AddThumbnail: React.FC<AddThumbnailProps> = ({ onClick, size = 'small' }) => {
  const [onHover, setOnHover] = useState<boolean>(false);
  let containerClasses = '';
  switch (size) {
    case 'small':
      containerClasses = 'w-[90px] h-[100px] ';
      break;
    case 'large':
      containerClasses = 'w-[111px] h-[140px]';
  }
  return (
    <div
      className={`flex cursor-pointer items-center justify-center rounded-md border-[1px] border-dashed border-white ${containerClasses} ${
        onHover ? 'border-secondary-dark-blue bg-primary-purple-hover/80' : ''
      }`}
      onMouseOver={() => {
        setOnHover(true);
      }}
      onMouseLeave={() => {
        setOnHover(false);
      }}
      onClick={() => onClick()}>
      <Icon className={`text-white`} name="large-plus" size="large" />
    </div>
  );
};

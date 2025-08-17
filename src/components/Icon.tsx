import React from 'react';
import { SvgIcon, SvgIconProps } from '@mui/material';

interface IconProps extends SvgIconProps {
  iconPath: string;
}

const Icon: React.FC<IconProps> = ({ iconPath, ...props }) => {
  return (
    <SvgIcon {...props}>
      <path d={iconPath} />
    </SvgIcon>
  );
};

export default Icon;
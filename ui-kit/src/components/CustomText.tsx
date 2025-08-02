import React from 'react';
import '../index.css';

interface CustomTextProps {
  children: React.ReactNode;
  style?: object; 
}

const CustomText: React.FC<CustomTextProps> = ({ children, style }) => {
  return (
    <p className="custom-text" style={style}>
      {children}
    </p>
  );
};

export default CustomText;
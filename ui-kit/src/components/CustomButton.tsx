
import '../index.css'; // Changed import path from '../index.css' to './index.css'

interface CustomButtonProps {
  onPress: () => void;
  title: string;
  style?: React.CSSProperties; // Use React.CSSProperties for better type checking
  textStyle?: React.CSSProperties; // Use React.CSSProperties for better type checking
}

const CustomButton: React.FC<CustomButtonProps> = ({ onPress, title, style, textStyle }) => {
  return (
    <button
      onClick={onPress}
      className="custom-button group relative overflow-hidden" // Added 'group' and 'overflow-hidden' for the effect
      style={style}
    >
      <span className="custom-button-text relative z-10" style={textStyle}>{title}</span>
      {/* This span will be used for the glowing effect in CSS */}
      <span className="absolute inset-0 custom-button-glow"></span>
    </button>
  );
};

export default CustomButton;

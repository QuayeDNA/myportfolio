import { ReactNode } from 'react';

interface CustomTooltipProps {
  text: string;
  children: ReactNode;
}

const CustomTooltip = ({ text, children }: CustomTooltipProps): JSX.Element => {
  return (
    <div className="tooltip">
      {children}
      <span className="tooltiptext">{text}</span>
    </div>
  );
};

export default CustomTooltip; 
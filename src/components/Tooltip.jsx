import PropTypes from 'prop-types';


const CustomTooltip = ({ text, children }) => {
  return (
    <div className="tooltip">
      {children}
      <span className="tooltiptext">{text}</span>
    </div>
  );
};

CustomTooltip.propTypes = {
  text: PropTypes.string,
  children: PropTypes.node,
};


export default CustomTooltip;

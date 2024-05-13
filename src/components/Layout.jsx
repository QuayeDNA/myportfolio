
import PropTypes from 'prop-types';

const Layout = ({ children }) => {
    return (
        <div className="p-2 md:p-4">
            {children}
        </div>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Layout;

import PropTypes from 'prop-types';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="p-4 w-full">
          {children}
        </div>
      </div>
    );
  };

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Layout;
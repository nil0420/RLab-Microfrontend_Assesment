import { useState } from 'react';
import '../index.css'; // Import the global CSS file

// Note: React Native 'View' elements are converted to 'div' or 'nav' for web.
// 'Text' elements are converted to 'span' or 'a' (for links).
// 'TextInput' is converted to 'input'.
// 'Pressable' is converted to 'button'.
const Navbar = () => {
  const [searchText, setSearchText] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSearch = () => {
    console.log("Searching for:", searchText);
  };

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left-container">
        <span className="navbar-logo">🚀 Host App</span>
      </div>

      <div className="navbar-right-container">
        <div className="navbar-links">
          <a href="#" className="navbar-link">Home</a>
          <a href="#" className="navbar-link">Transaction List</a>
          <a href="#" className="navbar-link">Settings</a>
        </div>

        <div className="navbar-search-container">
          <input
            type="text"
            className="navbar-search-input"
            placeholder="Search transactions..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch();
            }}
          />
        </div>

        <div className="navbar-profile-container">
          <button onClick={handleDropdownToggle} className="navbar-profile-button">
            <span className="navbar-profile-icon">👤</span>
          </button>
          {isDropdownOpen && (
            <div className="navbar-dropdown-menu">
              <a href="#" className="navbar-dropdown-item">Profile</a>
              <a href="#" className="navbar-dropdown-item">Logout</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
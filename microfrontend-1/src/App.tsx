import { useEffect } from 'react';
import AccountOverview from './AccountOverview';
// import Navbar from 'ui-kit/Navbar';
// import Footer from 'ui-kit/Footer';

const App = () => {
  useEffect(() => {
    console.log("🔥 MF1 App.tsx loaded");
  }, []);

  return (
    <div className="app-wrapper">
      <div className="app-container">
    
        <div className="content-wrapper">
          <h2>Microfrontend 1</h2>
          <div className="mf1-container">
            <AccountOverview />
          </div>
        </div>
        {/* <Footer /> */}
      </div>
    </div>
  );
};

export default App;
import { LOGO_URL } from "../utils/constants";

const HeaderComponent = () => {
  return (
    <div className="header">
      <img
        className="logo"
        src={LOGO_URL}
      />
      <div className="list-container">
        <ul className="list-items">
          <li className="list-item">Home</li>
          <li className="list-item">About Us</li>
          <li className="list-item">Help</li>
        </ul>
      </div>
    </div>
  );
};

export default HeaderComponent;
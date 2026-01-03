import React from "react";
import ReactDOM from "react-dom/client";

import HeaderComponent from "./src/components/Header";
import Body from "./src/components/Body";


const AppLayout = () => {
  return (
    <div className="app-container">
      <HeaderComponent />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);


// Can I use default export Find named export same time
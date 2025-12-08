import React from "react";

export default function HomeFooter(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Perla Azul Investments Ltd — All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

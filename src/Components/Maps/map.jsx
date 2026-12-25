import React from "react";

const MapsSection = () => {
  return (
    <div className="section pt-0">
        <div className="hero-container">
            <iframe
            loading="lazy"
            className="maps overflow-hidden"
            src="https://maps.google.com/maps?q=Jagat%20Trade%20Centre%2C%20Frazer%20Road%2C%20Patna%2C%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed"
            title="Dark Metrix Location - JTC, Frazer Road, Patna"
            aria-label="Dark Metrix Location - JTC, Frazer Road, Patna" 
            ></iframe>
        </div>
    </div>
  );
};

export default MapsSection;

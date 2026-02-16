import React from "react";

const WhatsAppButton = () => {
  return (
    <a href="https://api.whatsapp.com/send/?phone=919029000543&text=Hii&type=phone_number&app_absent=0" className="whatsapp-float" target="_blank" rel="noopener noreferrer"> 
    <div class="whatsapp-icon"> 
    <img src="/Whatsapp.png" style={{ borderRadius: "20%" }} alt="whatsapp"/> 
    </div> <span class="whatsapp-text">WhatsApp Us</span> 
    </a>
  );
};

export default WhatsAppButton;

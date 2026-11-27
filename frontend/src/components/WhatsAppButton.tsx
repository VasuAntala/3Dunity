import React from "react";
import { WhatsAppIcon } from "./icons";
import { inquiriesAPI } from "../services/api";

interface WhatsAppButtonProps {
  message?: string;
  phoneNumber?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = "Hello 3D Unity! I am interested in your 3D printing products and custom services.",
  phoneNumber = "8866961005",
}) => {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  const formattedNumber = cleanNumber.startsWith("91") ? cleanNumber : `91${cleanNumber}`;
  const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    try {
      inquiriesAPI.create({
        name: "WhatsApp Visitor",
        phone: "WhatsApp Floating Button",
        email: "",
        inquiryType: "whatsapp",
        message: "Visitor clicked the floating WhatsApp button to start a chat with 3D Unity.",
      });
    } catch (e) {
      // non-blocking
    }
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      title="Chat with 3D Unity on WhatsApp"
      aria-label="WhatsApp Chat"
      onClick={handleClick}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
};

export default WhatsAppButton;

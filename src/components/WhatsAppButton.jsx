import whatsappIcon from "../assets/WhatsAppLogo.png";

function WhatsAppButton() {
  const phone = "6591167000";
  const message = "Hi, I'm interested in your cars!";

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={whatsappIcon} alt="whatsapp" />
    </a>
  );
}

export default WhatsAppButton;
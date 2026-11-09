import { SOCIALS } from "../../data/site.js";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon,
} from "./Icons.jsx";

const ICONS = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  whatsapp: WhatsappIcon,
};

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {SOCIALS.map(({ key, label, href }) => {
        const Icon = ICONS[key];
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}

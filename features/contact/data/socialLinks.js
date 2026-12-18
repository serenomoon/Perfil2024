import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "../../../shared/ui/Icons";

export const SOCIAL_LINKS = Object.freeze([
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/saulofernandez/",
    ariaLabel: "LinkedIn",
    external: true,
    Icon: LinkedInIcon,
  },
  {
    id: "github",
    href: "https://github.com/serenomoon",
    ariaLabel: "GitHub",
    external: true,
    Icon: GitHubIcon,
  },
  {
    id: "instagram",
    href: "https://www.instagram.com/threetombs/",
    ariaLabel: "Instagram",
    external: true,
    Icon: InstagramIcon,
  },
  {
    id: "email",
    href: "mailto:saulofernandezibar@gmail.com",
    title: "saulofernandezibar@gmail.com",
    ariaLabel: "Email saulofernandezibar@gmail.com",
    external: false,
    Icon: MailIcon,
  },
]);

import { FaCircleInfo } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";
import { MdWorkspacePremium } from "react-icons/md";
import { IoArrowBack, IoPerson, IoVolumeHigh, IoVolumeMute } from "react-icons/io5";
import {
  AiFillGithub,
  AiFillLinkedin,
  AiOutlineInstagram,
  AiOutlineMail,
} from "react-icons/ai";

export const ContactIcon = ({ size = 24, color = "white", ...props }) => (
  <FaCircleInfo size={size} color={color} {...props} />
);

export const HomeIcon = ({ size = 32, color = "white", ...props }) => (
  <FaHome size={size} color={color} {...props} />
);

export const AboutIcon = ({ size = 24, color = "white", ...props }) => (
  <IoPerson size={size} color={color} {...props} />
);

export const WorkIcon = ({ size = 24, color = "white", ...props }) => (
  <MdWorkspacePremium size={size} color={color} {...props} />
);

export const LinkedInIcon = ({ size = 48, color = "white", ...props }) => (
  <AiFillLinkedin size={size} color={color} {...props} />
);

export const GitHubIcon = ({ size = 48, color = "white", ...props }) => (
  <AiFillGithub size={size} color={color} {...props} />
);

export const InstagramIcon = ({ size = 48, color = "white", ...props }) => (
  <AiOutlineInstagram size={size} color={color} {...props} />
);

export const MailIcon = ({ size = 48, color = "white", ...props }) => (
  <AiOutlineMail size={size} color={color} {...props} />
);

export const BackIcon = ({ size = 24, color = "white", ...props }) => (
  <IoArrowBack size={size} color={color} {...props} />
);

export const VolumeOnIcon = ({ size = 18, color = "currentColor", ...props }) => (
  <IoVolumeHigh size={size} color={color} {...props} />
);

export const VolumeOffIcon = ({ size = 18, color = "currentColor", ...props }) => (
  <IoVolumeMute size={size} color={color} {...props} />
);

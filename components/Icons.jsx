import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";

export const ContactIcon = (props) => (
  <FontAwesome6 name="circle-info" size={24} color="white" {...props} />
);

export const HomeIcon = (props) => (
  <FontAwesome name="home" size={32} color="white" {...props} />
);

export const AboutIcon = (props) => (
  <Ionicons name="person" size={24} color="white" {...props} />
);

export const WorkIcon = (props) => (
  <MaterialIcons name="workspace-premium" size={24} color="white" {...props} />
);

export const LinkedInIcon = (props) => (
  <AntDesign name="linkedin-square" size={24} color="white" {...props} />
);

export const GitHubIcon = (props) => (
  <AntDesign name="github" size={24} color="white" {...props} />
);

export const InstagramIcon = (props) => (
  <AntDesign name="instagram" size={24} color="white" {...props} />
);

export const MailIcon = (props) => (
  <AntDesign name="mail" size={24} color="white" {...props} />
);

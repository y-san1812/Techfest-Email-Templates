import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { CampusAmbassadorTemplate } from "./components/email-templates/CampusAmbassadorTemplate";
import { TechiesTemplate } from "./components/email-templates/TechiesTemplate";
import { FacultyTemplate } from "./components/email-templates/FacultyTemplate";
import { SponsorsTemplate } from "./components/email-templates/SponsorsTemplate";
import { GeneralAnnouncementTemplate } from "./components/email-templates/GeneralAnnouncementTemplate";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: CampusAmbassadorTemplate },
      { path: "campus-ambassador", Component: CampusAmbassadorTemplate },
      { path: "techies", Component: TechiesTemplate },
      { path: "faculty", Component: FacultyTemplate },
      { path: "sponsors", Component: SponsorsTemplate },
      { path: "general", Component: GeneralAnnouncementTemplate },
    ],
  },
]);

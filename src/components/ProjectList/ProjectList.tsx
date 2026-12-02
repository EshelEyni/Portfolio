import { FC } from "react";
import { Project } from "../../types";
import { InViewSection } from "../InViewSection/InViewSection";
import { ProjectPreview } from "../ProjectPreview/ProjectPreview";
import "./ProjectList.scss";

type ProjectListProps = {
  projects: Project[];
  showVideos?: boolean;
};

export const ProjectList: FC<ProjectListProps> = ({ projects, showVideos }) => {
  return (
    <ul className="projects-list">
      {projects.map((project, i) => (
        <InViewSection key={project.name}>
          <ProjectPreview project={project} idx={i} showVideo={showVideos} />
        </InViewSection>
      ))}
    </ul>
  );
};

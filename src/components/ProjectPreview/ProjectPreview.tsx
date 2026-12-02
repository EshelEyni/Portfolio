import { FC, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { Project } from "../../types";
import "./ProjectPreview.scss";
import { useNavigate } from "react-router-dom";
import classNames from "classnames";

type ProjectPreviewProps = {
  project: Project;
  idx: number;
  showVideo?: boolean;
};

export const ProjectPreview: FC<ProjectPreviewProps> = ({ project, idx, showVideo }) => {
  const navigate = useNavigate();
  const rowReverse = (idx + 1) % 2 === 0 ? true : false;
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: previewRef, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) void video.play().catch(() => {});
    else video.pause();
  }, [inView]);


  function onNavigate() {
    navigate(`/project/${project.name}`);
  }

  return (
    <article
      className={classNames("project-preview", {
        "project-preview--row-reverse": rowReverse,
      })}
    >
      {showVideo && project.videoUrl ? (
        <button
          ref={previewRef}
          className="project-preview__image"
          type="button"
          aria-label={`Play or pause the ${project.name} demo`}
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;

            if (video.paused) void video.play().catch(() => {});
            else video.pause();
          }}
        >
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.imageUrl}
            muted
            playsInline
            preload="none"
          />
        </button>
      ) : (
        <img
          className="project-preview__image"
          src={project.imageUrl}
          alt={project.name}
          onClick={onNavigate}
        />
      )}

      <div className="project-preview__content">
        <h3 className="project-preview__content__title">{project.name}</h3>
        <p className="project-preview__content__description">
          {project.description}
        </p>
        <button className="btn btn--animated" onClick={onNavigate}>
          <span>View project</span>
        </button>
      </div>
    </article>
  );
};

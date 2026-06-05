"use client";

import { TeamMember } from "@/data/team";
import { useReveal } from "@/lib/useReveal";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({
  member,
}: TeamCardProps) {
  const { ref, isVisible } =
    useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`team-card reveal ${
        member.delayClass
      } ${isVisible ? "active" : ""}`}
    >
      <div className="team-card-img">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
        />
      </div>

      <h3>{member.name}</h3>

      <p className="role">
        {member.role}
      </p>

      <p>{member.bio}</p>

      <div className="team-social">
        <a
          href={`mailto:${member.email}`}
          aria-label={member.name}
        >
          <i className="fas fa-envelope"></i>
        </a>

        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
  );
}
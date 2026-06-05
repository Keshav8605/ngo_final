"use client";

import { teamData } from "@/data/team";
import { useReveal } from "@/lib/useReveal";
import TeamCard from "./TeamCard";

export default function Team() {
  const {
    ref: headerRef,
    isVisible: headerVisible,
  } = useReveal<HTMLDivElement>();

  return (
    <section
      className="team-section section-padding"
      id="team"
    >
      <div className="container">

        <div
          ref={headerRef}
          className={`reveal ${
            headerVisible ? "active" : ""
          }`}
          style={{
            textAlign: "center",
            marginBottom: "56px",
          }}
        >
          <div className="section-label">
            Our Leadership
          </div>

          <h2 className="section-title">
            The People Behind the Mission
          </h2>

          <p className="section-subtitle">
            <em>
              "Empowering Lives, Enabling Dignity"
            </em>
            {" "}— A leadership that turns vision
            into impactful action.
          </p>
        </div>

        <div className="team-grid">
          {teamData.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
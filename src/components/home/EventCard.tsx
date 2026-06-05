"use client";

import { Event } from "@/data/events";
import { useReveal } from "@/lib/useReveal";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`event-card reveal ${event.delayClass} ${
        isVisible ? "active" : ""
      }`}
    >
      <div className="event-card-image">
        <img src={event.image} alt={event.title} />

        <div className="event-date-badge">
          <div className="day">{event.day}</div>
          <div className="month">{event.month}</div>
        </div>
      </div>

      <div className="event-card-body">
        <span className="event-tag">
          {event.tag}
        </span>

        <h3>{event.title}</h3>

        <p>{event.description}</p>
      </div>
    </div>
  );
}
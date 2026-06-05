import { eventsData } from "@/data/events";
import EventCard from "./EventCard";

export default function Events() {
  return (
    <section
      className="events-section section-padding"
      id="events"
    >
      <div className="container">

        <div
          style={{
            textAlign: "center",
            marginBottom: "56px",
          }}
        >
          <div className="section-label">
            Latest Updates
          </div>

          <h2 className="section-title">
            Recent Activities & Events
          </h2>

          <p className="section-subtitle">
            Stay updated with our latest initiatives
            and community activities.
          </p>
        </div>

        <div className="events-grid">
          {eventsData.map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
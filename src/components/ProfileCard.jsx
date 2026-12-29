import { MapPin } from "lucide-react";

export default function ProfileCard({ name, role, location, image, initials, tone, tags, featured = false }) {
  return (
    <article className={`profile-card ${tone} ${featured ? "featured" : ""}`}>
      <div className="profile-top">
        <span className="eyebrow">{featured ? "CREATIVE LEAD" : "COMMUNITY MEMBER"}</span>
      </div>
      <div className="avatar-wrap">
        <img className="profile-image" src={image} alt={`${name} portrait`} loading="lazy" />
        <span className="online-dot" aria-label="Available" />
      </div>
      <h3>{name}</h3>
      <p className="profile-role">{role}</p>
      <p className="location"><MapPin size={14} /> {location}</p>
      <div className="tag-row">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      <button className="profile-link" onClick={() => window.alert(`Hello! ${name}'s profile is ready to explore.`)}>
        View profile
      </button>
    </article>
  );
}
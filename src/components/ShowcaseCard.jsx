import React from 'react';
import { Link } from 'react-router-dom';

function ShowcaseCard({ title, description, imgSrc, rowClass }) {
  return (
    <div className={`row ${rowClass}`}>
      <div className="img-box">
        <img src={imgSrc} alt={title} />
      </div>
      <div className="text-box">
        <h2 className="lg-heading text-black">{title}</h2>
        <p className="text-gray">{description}</p>
        <Link to="/about" className="btn btn-secondary">More</Link>
      </div>
    </div>
  );
}

export default ShowcaseCard;

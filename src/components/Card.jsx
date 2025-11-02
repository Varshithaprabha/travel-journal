import React from "react";

export default function Card(props) {
    return (
        <div className="card">
            <img src={props.imageUrl} className="card--image" alt={props.title} />
            <div className="card--info">
                <div className="card--location">
                    <img src="https://img.icons8.com/emoji/48/000000/red-circle-emoji.png" alt="pin" className="card--pin" />
                    <span className="card--country">{props.location.toUpperCase()}</span>
                    <a href={props.googleMapsUrl} className="card--map-link">View on Google Maps</a>
                </div>
                <h2 className="card--title">{props.title}</h2>
                <p className="card--date">{props.startDate} - {props.endDate}</p>
                <p className="card--desc">{props.description}</p>
            </div>
        </div>
    );
}


import React from 'react';
import './UserCard.css';

const avatarUrl = username => `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}&mood=happy`;

export default function UserCard({ user }){
    return (
        <div className="card h-100 shadow-sm">
        <img
            src={avatarUrl(user.username)}
            className="card-img-top avatar-img"
            alt={`${user.username} avatar`}
        />
        <div className="card-body">
            <h5 className="card-title mb-1">{user.name}</h5>
            <p className="mb-1"><strong>Username:</strong> {user.username}</p>
            <p className="mb-1"><strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></p>
            <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
            <p className="mb-0"><strong>Company:</strong> {user.company?.name}</p>
        </div>
        <div className="card-footer text-muted small">
            {user.address?.city} — {user.website}
        </div>
        </div>
    );
}

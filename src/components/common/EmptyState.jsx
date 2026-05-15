import React from 'react';
import { FiInbox } from 'react-icons/fi';
import './EmptyState.css';

const EmptyState = ({ title, message, actionText, onAction, icon }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        {icon || <FiInbox />}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message text-muted">{message}</p>
      {actionText && onAction && (
        <button onClick={onAction} className="btn btn-primary mt-4">
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;

import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, subtitle, breadcrumbs }) => {
  return (
    <div className="page-header">
      <div className="container">
        {breadcrumbs && (
          <div className="breadcrumbs text-sm text-muted">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <span className={crumb.active ? 'active' : ''}>{crumb.label}</span>
                {index < breadcrumbs.length - 1 && <span className="separator">/</span>}
              </React.Fragment>
            ))}
          </div>
        )}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle text-muted">{subtitle}</p>}
      </div>
    </div>
  );
};

export default PageHeader;

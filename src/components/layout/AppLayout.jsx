import React from 'react';

export const AppLayout = ({ children }) => {
    return (
        <div className="app-layout">
            {children}
        </div>
    );
};

export const TopBar = ({ projectName, step, totalSteps, status }) => {
    return (
        <div className="top-bar">
            <div className="project-name">
                <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>{projectName}</span>
            </div>
            <div className="progress-indicator">
                Step {step} <span style={{ color: '#999', margin: '0 4px' }}>/</span> {totalSteps}
            </div>
            <div className={`status-badge ${status.toLowerCase().replace(/\s+/g, '-')}`}>
                {status}
            </div>
        </div>
    );
};

export const ContextHeader = ({ title, description }) => {
    return (
        <div className="context-header">
            <h1>{title}</h1>
            <p className="text-muted" style={{ fontSize: '1.1rem' }}>{description}</p>
        </div>
    );
};

export const Workspace = ({ children }) => {
    return <div className="main-content">{children}</div>;
};

export const PrimaryWorkspace = ({ children }) => {
    return <div className="primary-workspace">{children}</div>;
};

export const SecondaryPanel = ({ children }) => {
    return <div className="secondary-panel">{children}</div>;
};

export const ProofFooter = ({ checklist = [], onCheck }) => {
    return (
        <div className="proof-footer">
            <div className="proof-footer-content">
                <div className="checklist" style={{ display: 'flex', gap: '32px' }}>
                    {checklist.map((item, index) => (
                        <label key={index} className="checklist-item" style={{ cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() => onCheck(index)}
                            />
                            <span style={{
                                color: item.checked ? 'var(--success-color)' : 'var(--text-primary)',
                                textDecoration: item.checked ? 'none' : 'none',
                                fontWeight: item.checked ? 600 : 400
                            }}>
                                {item.label}
                            </span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

import React from 'react';

export const Input = ({ label, className = '', ...props }) => {
    return (
        <div className={`input-wrapper ${className}`} style={{ width: '100%' }}>
            {label && <label className="input-label">{label}</label>}
            <input className="input-field" {...props} />
        </div>
    );
};

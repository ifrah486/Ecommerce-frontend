import React, { useState } from "react";

export const Submenu = () => {
    const [activeTab, setActiveTab] = useState('Details');

    const tabs = [
      { id: 'Details', label: 'Details' },
      { id: 'MoreInformation', label: 'More Information' },
      { id: 'Reviews', label: 'Reviews (0)' }
    ];

    return (
        <section className="submenu">
            <div style={{
                width: '100%',
                maxWidth: '1200px',
                margin: '40px auto 0',
                padding: '20px'
            }}>
                {/* Left-aligned tabs container */}
                <div style={{
                    borderBottom: '1px solid #ddd',
                    marginBottom: '20px'
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'flex-start', // Changed to left-align
                        maxWidth: '1200px',
                        margin: '0 auto'
                    }}>
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                style={{
                                    padding: '12px 25px',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: activeTab === tab.id ? 'red' : '#666',
                                    borderBottom: activeTab === tab.id ? '2px solid red' : 'none',
                                    transition: 'all 0.3s ease'
                                }}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Left-aligned content */}
                <div style={{
                    lineHeight: '1.6',
                    padding: '20px 0',
                    textAlign: 'left', // Changed to left-align
                    maxWidth: '1200px',
                    margin: '0'
                }}>
                    {activeTab === 'Details' && (
                        <p>
                            The domestic dog is a descendant of the wolf. The dog derived from an ancient, 
                            extinct wolf, and the modern grey wolf is the dog's nearest living relative. 
                            The dog was the first species to be domesticated, by hunter-gatherers. These 
                            will include the core vaccines, which are administered in a series of three: 
                            at 6-, 12-, and 16 weeks old.
                        </p>
                    )}
                    
                    {activeTab === 'MoreInformation' && (
                        <p>
                            I noticed the dog derived from an ancient, extinct wolf, and the modern grey 
                            wolf is the dog's nearest. These will include the core vaccines, which are 
                            administered in a series of three: at 6-, 12-, and 16 weeks old.
                        </p>
                    )}
                    
                    {activeTab === 'Reviews' && (
                        <p>
                            No reviews yet. Be the first to review!
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};
import React from 'react';

export default function ResultCard({ data }) {
    if (!data) return null;

    const dnaColors = {
        energy: '#E24B4A',
        mood: '#7F77DD',
        danceability: '#1D9E75',
        discovery: '#378ADD',
        depth: '#D85A30'
    };

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <span style={{ background: '#EAF3DE', color: '#27500A', padding: '4px 16px', borderRadius: '99px', fontSize: '12px', fontWeight: '500' }}>
                    Your Music Archetype
                </span>
                <h1 style={{ fontSize: '32px', fontWeight: '600', margin: '12px 0 4px' }}>
                    {data.archetype}
                </h1>
                <p style={{ color: '#888', fontSize: '16px', margin: '0' }}>
                    {data.tagline}
                </p>
            </div>

            {/* Description */}
            <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>About you</p>
                <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#333', margin: '0' }}>
                    {data.description}
                </p>
            </div>

            {/* Music DNA */}
            <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Music DNA</p>
                {Object.entries(data.dna).map(([key, val]) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                        <span style={{ color: '#888', fontSize: '13px', minWidth: '100px', textTransform: 'capitalize' }}>{key}</span>
                        <div style={{ flex: 1, height: '6px', background: '#e0e0e0', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: `${val}%`, height: '100%', background: dnaColors[key] || '#7F77DD', borderRadius: '3px', transition: 'width 1s ease' }}></div>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: '500', minWidth: '32px', textAlign: 'right' }}>{val}%</span>
                    </div>
                ))}
            </div>

            {/* Personality Traits */}
            <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Your traits</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {data.personality_traits.map((trait, i) => (
                        <span key={i} style={{ padding: '6px 14px', borderRadius: '99px', background: '#EEEDFE', color: '#3C3489', fontSize: '13px', fontWeight: '500' }}>
                            {trait}
                        </span>
                    ))}
                </div>
            </div>

            {/* What it says */}
            <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>What your taste says about you</p>
                <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#333', margin: '0' }}>
                    {data.what_it_says}
                </p>
            </div>

            {/* Fun Fact */}
            <div style={{ background: '#E1F5EE', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#085041', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Fun fact 🎵</p>
                <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#085041', margin: '0' }}>
                    {data.fun_fact}
                </p>
            </div>

            {/* Top Genres */}
            <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
                <p style={{ fontSize: '13px', fontWeight: '500', color: '#888', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Top genres</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {data.top_genres.map((genre, i) => (
                        <span key={i} style={{ padding: '6px 14px', borderRadius: '99px', background: '#E6F1FB', color: '#0C447C', fontSize: '13px', fontWeight: '500' }}>
                            {genre}
                        </span>
                    ))}
                </div>
            </div>

            {/* Share Button */}
            <div style={{ textAlign: 'center' }}>
                <button onClick={() => {
                    const text = `🎵 My Music Personality\n\nArchetype: ${data.archetype}\n${data.tagline}\n\n${data.description}`;
                    navigator.clipboard.writeText(text);
                    alert('Profile copied! Share it anywhere 🎉');
                }} style={{ padding: '14px 32px', fontSize: '15px', background: '#1DB954', color: 'white', border: 'none', borderRadius: '50px', cursor: 'pointer', fontWeight: '500' }}>
                    Share my profile 🎵
                </button>
            </div>

        </div>
    );
}
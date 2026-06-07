import React, { useEffect, useState } from 'react';
import { loginWithSpotify, exchangeToken } from './utils/spotifyAuth';
import { getAllData } from './utils/spotifyApi';
import { analyzeWithClaude } from './utils/analyzePersonality';
import ResultCard from './components/ResultCard';

export default function App() {
    const [token, setToken] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const code = new URLSearchParams(window.location.search).get('code');
        if (code) handleCallback(code);
    }, []);

    async function handleCallback(code) {
        setLoading(true);
        const { access_token } = await exchangeToken(code);
        setToken(access_token);
        window.history.replaceState({}, document.title, '/');
        const spotifyData = await getAllData(access_token);
        const profile = await analyzeWithClaude(spotifyData);
        setResult(profile);
        setLoading(false);
    }

    if (loading) return (
        <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
            <h2>🎵 Analyzing your music...</h2>
            <p>Please wait a moment...</p>
        </div>
    );

    if (result) return <ResultCard data={result} />;

    return (
        <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
            <h1>🎵 Music Personality App</h1>
            <p>Discover your music DNA powered by Spotify + AI</p>
            <button onClick={loginWithSpotify} style={{
                padding: '14px 32px', fontSize: '16px',
                background: '#1DB954', color: 'white',
                border: 'none', borderRadius: '50px', cursor: 'pointer'
            }}>
                Connect Spotify
            </button>
        </div>
    );
}
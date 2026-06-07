const CLIENT_ID = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
const REDIRECT = process.env.REACT_APP_REDIRECT_URI;
const SCOPES = [
    'user-top-read',
    'user-read-recently-played',
    'user-library-read'
].join(' ');

function generateVerifier(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

async function generateChallenge(verifier) {
    const data = new TextEncoder().encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(digest)))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

export async function loginWithSpotify() {
    const verifier = generateVerifier(128);
    const challenge = await generateChallenge(verifier);
    localStorage.setItem('verifier', verifier);

    const params = new URLSearchParams({
        response_type: 'code',
        client_id: CLIENT_ID,
        scope: SCOPES,
        redirect_uri: REDIRECT,
        code_challenge_method: 'S256',
        code_challenge: challenge
    });

    window.location = `https://accounts.spotify.com/authorize?${params}`;
}

export async function exchangeToken(code) {
    const verifier = localStorage.getItem('verifier');
    const body = new URLSearchParams({
        client_id: CLIENT_ID,
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT,
        code_verifier: verifier
    });

    const res = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
    });
    return res.json();
}
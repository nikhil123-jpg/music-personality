const BASE = 'https://api.spotify.com/v1';

async function fetchSpotify(endpoint, token) {
    const res = await fetch(BASE + endpoint, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.json();
}

export async function getAllData(token) {
    const [topTracks, topArtists, recent] = await Promise.all([
        fetchSpotify('/me/top/tracks?limit=50&time_range=medium_term', token),
        fetchSpotify('/me/top/artists?limit=20&time_range=medium_term', token),
        fetchSpotify('/me/player/recently-played?limit=50', token)
    ]);

    const safeTracks = topTracks?.items || [];
    const safeArtists = topArtists?.items || [];

    let features = { audio_features: [] };
    if (safeTracks.length > 0) {
        const trackIds = safeTracks.map(t => t.id).join(',');
        features = await fetchSpotify(
            `/audio-features?ids=${trackIds}`, token
        );
    }

    return {
        topTracks: { items: safeTracks },
        topArtists: { items: safeArtists },
        recent,
        features: { audio_features: features?.audio_features || [] }
    };
}
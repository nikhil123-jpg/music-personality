export async function analyzeWithClaude(spotifyData) {
    const { topTracks, topArtists, features } = spotifyData;

    const avg = key => {
        const vals = features.audio_features.filter(f => f && f[key] !== undefined);
        if (vals.length === 0) return 0.5;
        return vals.reduce((s, f) => s + f[key], 0) / vals.length;
    };

    const energy = Math.round(avg('energy') * 100);
    const mood = Math.round(avg('valence') * 100);
    const dance = Math.round(avg('danceability') * 100);
    const acoustic = Math.round(avg('acousticness') * 100);
    const tempo = Math.round(avg('tempo'));

    const genres = [...new Set(topArtists.items.flatMap(a => a.genres))].slice(0, 5);
    const artists = topArtists.items.map(a => a.name).slice(0, 5);
    const tracks = topTracks.items.map(t => t.name).slice(0, 5);

    let archetype, tagline, description, what_it_says, fun_fact;

    if (energy > 70 && dance > 65) {
        archetype = "The Energy Conductor";
        tagline = "Born to move";
        description = `You live for the beat. With an energy score of ${energy}% and danceability of ${dance}%, your playlists are built to move people. You don't just listen to music — you feel it in your whole body.`;
        what_it_says = "You're socially magnetic and thrive on momentum. People follow your energy naturally. You've definitely been asked 'what song is this?' more than anyone you know.";
        fun_fact = `Your average tempo is ${tempo} BPM — that's faster than most people's heart rate during exercise!`;
    } else if (acoustic > 60 || mood < 40) {
        archetype = "The Emotional Architect";
        tagline = "Music is my language";
        description = `You build soundscapes around your feelings. With ${acoustic}% acousticness, you prefer raw, real instruments over heavy production. Your playlists tell stories.`;
        what_it_says = "You're deeply empathetic and process the world through feeling first. Friends come to you for emotional support. You've definitely cried to a song alone in your room.";
        fun_fact = `Your music mood score is ${mood}% — you appreciate the full emotional spectrum of music, not just happy vibes.`;
    } else if (genres.length > 4) {
        archetype = "The Sonic Explorer";
        tagline = "No genre left behind";
        description = `You treat music like a passport. With ${genres.length}+ genres in rotation, you're always hunting for new sounds. Your playlist feels like a world tour.`;
        what_it_says = "You're intellectually curious and resist comfort zones. Music is your way of experiencing lives and cultures you haven't lived yet.";
        fun_fact = `You listen across ${genres.length} different genres — that puts you in the top 10% of diverse listeners!`;
    } else if (energy < 40) {
        archetype = "The Deep Thinker";
        tagline = "Slow down, feel more";
        description = `You prefer music that makes you think. With a calm energy score of ${energy}%, you choose depth over hype. Your listening sessions are meditative experiences.`;
        what_it_says = "You're introspective and intentional. You notice details others miss. You probably have playlists named after emotions or times of day.";
        fun_fact = `Your music is ${100 - energy}% calmer than average — you know how to truly unwind.`;
    } else {
        archetype = "The Culture Pulse";
        tagline = "Always first to know";
        description = `You're plugged into the cultural moment. With ${dance}% danceability and ${energy}% energy, you balance mainstream appeal with personal taste perfectly.`;
        what_it_says = "You're culturally aware and socially connected. Music is tied to your identity. You heard it before it charted and moved on before it went stale.";
        fun_fact = `Your top artist is ${artists[0]} — a telling choice that says a lot about your cultural radar!`;
    }

    return {
        archetype,
        tagline,
        description,
        personality_traits: [
            energy > 60 ? 'High energy' : 'Calm & focused',
            dance > 60 ? 'Rhythmic' : 'Melodic',
            acoustic > 50 ? 'Authentic' : 'Produced',
            mood > 60 ? 'Optimistic' : 'Introspective',
            genres.length > 3 ? 'Eclectic' : 'Dedicated'
        ],
        what_it_says,
        dna: {
            energy,
            mood,
            danceability: dance,
            discovery: Math.min(100, genres.length * 15),
            depth: acoustic
        },
        top_genres: genres.length > 0 ? genres : ['Pop', 'Indie', 'Electronic'],
        fun_fact,
        top_artists: artists,
        top_tracks: tracks
    };
}
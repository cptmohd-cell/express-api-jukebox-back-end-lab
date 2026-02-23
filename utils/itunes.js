// Helper to fetch cover art and sound clip URLs from the iTunes Search API.
// This is free and requires no API key.

async function fetchTrackData(title, artist) {
  const query = encodeURIComponent(`${title} ${artist}`);
  const url = `https://itunes.apple.com/search?term=${query}&media=music&limit=1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.resultCount > 0) {
      const result = data.results[0];
      return {
        coverArtUrl: result.artworkUrl100 || null,
        soundClipUrl: result.previewUrl || null,
      };
    }

    return { coverArtUrl: null, soundClipUrl: null };
  } catch (error) {
    console.error("iTunes API error:", error.message);
    return { coverArtUrl: null, soundClipUrl: null };
  }
}

module.exports = fetchTrackData;

import { steamApi } from '../enum/steam.enum.js';

/**
 * Fetches game details from the Steam API for a given app ID.
 * @param {string|number} appId - The Steam app ID of the game.
 */

export async function fetchGameDetails(appId) {
    const url = `${steamApi.STEAM_API_URL}?appids=${appId}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch game details for appId ${appId}: ${response.status}`);
    }

    const data = await response.json();
    const entry = data[appId];

    if (!entry || !entry.success) {
        throw new Error(`No game details found for appId ${appId}`);
    }

    return entry.data;
}
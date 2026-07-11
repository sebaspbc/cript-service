import { fetchGameDetails } from '../services/steamService.js';

/**
 * Lambda function to get game details from the Steam API.
 * @param {Object} event - The event object containing parameters.
 */

export async function getGameDetailsHandler(event) {
    const { appId } = event;

    if (!appId) {
        throw new Error('Missing required parameter: appId');
    }

    const details = await fetchGameDetails(appId);

    return {
        appId,
        name: details.name,
        price: details.price_overview
        ? `${details.price_overview.final / 100} ${details.price_overview.currency}`
        : 'No disponible / Gratis',
        releaseDate: details.release_date?.date,
        developers: details.developers,
        genres: details.genres?.map((g) => g.description),
    };
}


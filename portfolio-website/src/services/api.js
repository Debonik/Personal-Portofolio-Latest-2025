const STRAPI_URL = 'http://localhost:1337';

/**
 * Helper to fetch data from Strapi
 * @param {string} endpoint - The API endpoint (e.g., 'articles')
 * @param {object} params - Query parameters
 */
/**
 * Helper to fetch data from Strapi
 * @param {string} endpoint - The API endpoint (e.g., 'articles')
 * @param {object} params - Query parameters
 */
export const fetchFromStrapi = async (endpoint, params = {}) => {
    try {
        const url = new URL(`${STRAPI_URL}/api/${endpoint}`);

        // Helper to append nested params
        const appendParams = (key, value) => {
            if (typeof value === 'object' && value !== null) {
                Object.keys(value).forEach(subKey => {
                    appendParams(`${key}[${subKey}]`, value[subKey]);
                });
            } else {
                url.searchParams.append(key, value);
            }
        };

        // Add default populate=* to get images and relations
        if (!params.populate) {
            url.searchParams.append('populate', '*');
        }

        // Add other params
        Object.keys(params).forEach(key => {
            appendParams(key, params[key]);
        });

        const response = await fetch(url.toString());

        if (!response.ok) {
            throw new Error(`Error fetching from Strapi: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Strapi Fetch Error:', error);
        return null;
    }
};

/**
 * Get full image URL from Strapi media object
 */
export const getStrapiMedia = (media) => {
    if (!media) return null;

    // Handle Strapi v5 flattened response (media is the object directly)
    if (media.url) {
        const { url } = media;
        if (url.startsWith('/')) {
            return `${STRAPI_URL}${url}`;
        }
        return url;
    }

    // Handle Strapi v4 or v5 unflattened (media.data exists)
    if (media.data) {
        const { url } = media.data.attributes || media.data;
        if (url.startsWith('/')) {
            return `${STRAPI_URL}${url}`;
        }
        return url;
    }

    return null;
};

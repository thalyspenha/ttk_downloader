/**
 * Fetches TikTok video metadata and no-watermark download link
 * Uses a common extraction pattern via a public downloader proxy to ensure reliability
 */
export async function getTikTokVideo(url) {
    try {
        // We'll use a reliable extraction service (tikwm.com is a common stable one for this)
        // alternative: parsing tiktok's own internal API headers (more fragile)
        const response = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`);
        const data = await response.json();

        if (data.code !== 0) {
            throw new Error(data.msg || 'Falha ao processar o vídeo');
        }

        const { title, cover, author, play } = data.data;

        return {
            title,
            cover,
            author: author.nickname,
            downloadUrl: play, // This is the HD No-Watermark URL
        };
    } catch (error) {
        console.error('TikTok Scraper Error:', error);
        throw error;
    }
}

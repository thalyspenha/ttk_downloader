import { NextResponse } from 'next/server';
import { getTikTokVideo } from '@/lib/tiktok';

export async function POST(req) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL é obrigatória' }, { status: 400 });
        }

        // Basic validation
        if (!url.includes('tiktok.com')) {
            return NextResponse.json({ error: 'URL inválida do TikTok' }, { status: 400 });
        }

        const videoData = await getTikTokVideo(url);

        return NextResponse.json(videoData);
    } catch (error) {
        return NextResponse.json({ error: error.message || 'Erro interno no servidor' }, { status: 500 });
    }
}

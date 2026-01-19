import { NextResponse } from 'next/server';
import { getChapterContent } from '@/lib/novels';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string; chapter: string }> }
) {
    const { id, chapter } = await params;

    // Decoding if necessary, though chapter filename usually safe
    const content = await getChapterContent(id, chapter);

    if (content === null) {
        return NextResponse.json({ error: 'Chapter not found' }, { status: 404 });
    }

    return NextResponse.json({ content });
}

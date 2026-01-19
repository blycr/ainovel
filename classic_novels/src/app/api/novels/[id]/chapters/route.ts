import { NextResponse } from 'next/server';
import { getChapters } from '@/lib/novels';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const chapters = await getChapters(id);

    if (!chapters) {
        return NextResponse.json({ error: 'Novel not found' }, { status: 404 });
    }

    return NextResponse.json(chapters);
}

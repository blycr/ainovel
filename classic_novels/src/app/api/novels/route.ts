import { NextResponse } from 'next/server';
import { getNovels } from '@/lib/novels';

export async function GET() {
    const novels = await getNovels();
    return NextResponse.json(novels);
}

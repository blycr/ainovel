import { getChapters, NOVELS } from '@/lib/novels';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function NovelPage({ params }: PageProps) {
    // Await params for future-proof Next.js support
    const { id } = await params;

    const novel = NOVELS[id];
    if (!novel) notFound();

    const chapters = await getChapters(id);
    if (!chapters) notFound();

    return (
        <main className="container fade-in" style={{ paddingTop: '2rem' }}>
            <Link href="/" className="btn" style={{ marginBottom: '2rem', display: 'inline-block', padding: '0.5rem 1.5rem' }}>
                ← 返回首页
            </Link>

            <div className="chapter-header">
                <h1 className="title">{novel.title} - 目录</h1>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div className="chapter-list">
                    {chapters.map((chapter) => {
                        // Extract pure number for displaying if needed, or just use full name
                        return (
                            <Link
                                href={`/novel/${id}/${chapter.id}`}
                                key={chapter.id}
                                className="chapter-item"
                            >
                                {chapter.title}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}

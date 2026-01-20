import { getChapterContent, NOVELS, getChapters, getNovels } from '@/lib/novels';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string; chapter: string }>;
}

export async function generateStaticParams() {
    const novels = await getNovels();
    const params = [];

    // Pre-calculate paths for all chapters in all novels
    for (const novel of novels) {
        const chapters = await getChapters(novel.id);
        if (chapters) {
            for (const chapter of chapters) {
                params.push({
                    id: novel.id,
                    chapter: chapter.id,
                });
            }
        }
    }
    return params;
}

export default async function ChapterPage({ params }: PageProps) {
    // Await params
    const { id, chapter } = await params;

    const novel = NOVELS[id];
    if (!novel) notFound();

    // Decode chapter filename if it was URL encoded (though usually auto-decoded by Next.js)
    const decodedChapter = decodeURIComponent(chapter);

    // Retrieve content
    // Decoding if necessary, though chapter filename usually safe
    const content = await getChapterContent(id, decodedChapter); // Kept using decodedChapter as per original logic

    if (content === null) {
        notFound();
    }

    // Determine prev/next chapters
    // Fetch all chapters to find index (inefficient for larger lists but fine for 120 items)
    const allChapters = await getChapters(id);
    const currentIndex = allChapters ? allChapters.findIndex(c => c.id === decodedChapter) : -1;
    const prevChapter = currentIndex > 0 ? allChapters![currentIndex - 1] : null;
    const nextChapter = (allChapters && currentIndex < allChapters.length - 1) ? allChapters![currentIndex + 1] : null;

    // Process Content Logic
    const processText = (text: string) => {
        const lines = text.split('\n');
        const paragraphs: string[] = [];
        let currentPara = '';
        let lastLineWrapped = false;

        // Heuristic: Calculate "full line" length based on 90th percentile of line lengths
        // This helps detect the hard-wrap width of the specific file
        const lineLengths = lines.map(l => l.length).filter(l => l > 10); // ignore very short lines
        lineLengths.sort((a, b) => a - b);
        const wrapWidth = lineLengths.length > 0
            ? lineLengths[Math.floor(lineLengths.length * 0.85)] // 85th percentile
            : 35; // Fallback

        const threshold = Math.max(25, wrapWidth - 6); // Allow some variance (e.g. punctuation at end)

        lines.forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed) {
                if (currentPara) {
                    paragraphs.push(currentPara);
                    currentPara = '';
                }
                lastLineWrapped = false;
                return;
            }

            // Check for paragraph start (Indentation)
            // Checks for: Full-width space, 2+ spaces, or tab
            const isIndented = line.startsWith('　') || line.startsWith('  ') || line.startsWith('\t');

            // Determine if we should merge with previous line
            // Merge if: Previous was a "full" line AND this one is NOT clearly a new paragraph (indented)
            if (lastLineWrapped && !isIndented) {
                currentPara += trimmed;
            } else {
                // Push previous paragraph if exists
                if (currentPara) {
                    paragraphs.push(currentPara);
                }
                currentPara = trimmed;
            }

            // Check if THIS line looks like it was hard-wrapped
            // It is "wrapped" if it meets the length threshold
            lastLineWrapped = line.length >= threshold;
        });

        if (currentPara) paragraphs.push(currentPara);
        return paragraphs;
    };

    const paragraphs = processText(content);

    return (
        <div className="reader-wrapper fade-in">
            <div className="container" style={{ paddingBottom: 0 }}>
                <Link href={`/novel/${id}`} className="btn" style={{ marginTop: '2rem', padding: '0.5rem 1.5rem' }}>
                    ← 返回目录
                </Link>
            </div>

            <article className="reader-container">
                <header className="reader-header">
                    <p style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>{novel.title}</p>
                    <h1 className="reader-title">{decodedChapter.replace('.txt', '')}</h1>
                </header>

                <div className="reader-content">
                    {paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>

                <nav className="reader-nav">
                    {prevChapter ? (
                        <Link href={`/novel/${id}/${prevChapter.id}`} className="btn">
                            上一回
                        </Link>
                    ) : (
                        <span className="btn btn-disabled">上一回</span>
                    )}

                    {nextChapter ? (
                        <Link href={`/novel/${id}/${nextChapter.id}`} className="btn">
                            下一回
                        </Link>
                    ) : (
                        <span className="btn btn-disabled">下一回</span>
                    )}
                </nav>
            </article>
        </div>
    );
}

import fs from 'fs';
import path from 'path';

// Adjust this path based on deployment or local env
// Locally it's c:\Users\blycr\ainovel
// In Docker it will be /data
const BASE_PATH = process.env.NOVELS_DIR || path.resolve(process.cwd(), '..');

export const NOVELS: Record<string, { title: string; dir: string; fullDir: string }> = {
    'red-chamber': {
        title: '红楼梦',
        dir: '红楼梦',
        fullDir: path.join(BASE_PATH, '红楼梦')
    },
    'three-kingdoms': {
        title: '三国演义',
        dir: '三国演义',
        fullDir: path.join(BASE_PATH, '三国演义')
    },
    'water-margin': {
        title: '水浒传',
        dir: '水浒传',
        fullDir: path.join(BASE_PATH, '水浒传')
    },
    'journey-west': {
        title: '西游记',
        dir: '西游记',
        fullDir: path.join(BASE_PATH, '西游记')
    },
};

export async function getNovels() {
    return Object.entries(NOVELS).map(([id, info]) => ({
        id,
        title: info.title,
    }));
}

export async function getChapters(novelId: string) {
    const novel = NOVELS[novelId];
    if (!novel) return null;

    try {
        const files = await fs.promises.readdir(novel.fullDir);
        // Filter .txt and sort
        const chapters = files
            .filter(f => f.endsWith('.txt'))
            .sort((a, b) => {
                // Extract numbers to sort correctly (第001回 vs 第010回)
                const getNum = (s: string) => parseInt(s.match(/\d+/)?.[0] || '0');
                return getNum(a) - getNum(b);
            })
            .map(filename => {
                // Remove naming noise if needed, or keep filename
                // Assumes filename format "第xxx回.txt"
                const title = filename.replace('.txt', '');
                return {
                    id: filename, // use filename as ID
                    title
                };
            });
        return chapters;
    } catch (error) {
        console.error("Error reading directory", novel.fullDir, error);
        return [];
    }
}

export async function getChapterContent(novelId: string, chapterFile: string) {
    const novel = NOVELS[novelId];
    if (!novel) return null;

    const filePath = path.join(novel.fullDir, chapterFile);
    try {
        const content = await fs.promises.readFile(filePath, 'utf-8');
        return content;
    } catch (error) {
        return null;
    }
}

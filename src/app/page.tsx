import { getNovels } from '@/lib/novels';
import Link from 'next/link';
import Image from 'next/image';

export default async function Home() {
  const novels = await getNovels();

  return (
    <main className="container fade-in" style={{ paddingTop: '4rem' }}>
      <h1 className="title">中国传统经典名著</h1>
      <div className="novel-grid">
        {novels.map((novel, index) => (
          <Link href={`/novel/${novel.id}`} key={novel.id} className="novel-card" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="card-image-wrapper">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/${novel.id}.png`}
                alt={novel.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="card-image"
                priority={index < 2}
              />
            </div>
            <div className="card-content">
              <h2>{novel.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

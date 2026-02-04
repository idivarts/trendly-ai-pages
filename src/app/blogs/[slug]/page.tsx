import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getBlogPost, getBlogPosts } from '@/lib/blog';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Needed for Static Export to know all paths
export async function generateStaticParams() {
    const posts = await getBlogPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getBlogPost(slug);
    if (!post) return {};
    return {
        title: `${post.meta.title} - Trendly AI`,
        description: post.meta.description,
    };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getBlogPost(slug);

    if (!post) {
        notFound();
    }

    return (
        <Container>
            <Section size="small">
                <Link href="/blogs" style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'inline-block' }}>
                    ← Back to Blog
                </Link>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{post.meta.title}</h1>
                <div style={{ color: 'var(--secondary)', marginBottom: '2rem' }}>
                    {new Date(post.meta.date).toLocaleDateString()}
                </div>
                <article style={{ fontSize: '1.125rem', lineHeight: 1.8, maxWidth: '65ch', paddingBottom: '3rem' }}>
                    {post.content}
                </article>
            </Section>
        </Container>
    );
}

import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getBlogPosts } from '@/lib/blog';
import Link from 'next/link';

export const metadata = {
    title: 'Blog - Trendly AI',
    description: 'Latest insights and trends in Artificial Intelligence.',
};

export default async function BlogIndex() {
    const posts = await getBlogPosts();

    return (
        <Container>
            <Section>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Latest Insights</h1>
                <div style={{ display: 'grid', gap: '2rem' }}>
                    {posts.map((post) => (
                        <div key={post.slug} style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                            <Link href={`/blogs/${post.slug}`} style={{ fontSize: '1.5rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                                {post.title}
                            </Link>
                            <div style={{ color: 'var(--secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {new Date(post.date).toLocaleDateString()}
                            </div>
                            <p style={{ lineHeight: 1.6 }}>{post.description}</p>
                        </div>
                    ))}
                </div>
            </Section>
        </Container>
    );
}

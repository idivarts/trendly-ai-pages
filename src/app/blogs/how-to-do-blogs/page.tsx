import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getBlogPosts } from '@/lib/blog';
import Link from 'next/link';

export const metadata = {
    title: 'How To Do Blogs - Trendly',
    description: 'Tutorials and guides on how to use Trendly efficiently.',
};

export default async function HowToDoBlogs() {
    const posts = await getBlogPosts();

    return (
        <Container>
            <Section>
                <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>How To Do</h1>
                <p style={{ color: 'var(--muted-foreground)', marginBottom: '3rem' }}>Step-by-step guides and tutorials.</p>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    {posts.map((post) => (
                        <div key={post.slug} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                            <Link href={`/blogs/${post.slug}`} style={{ fontSize: '1.5rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                                {post.title}
                            </Link>
                            <div style={{ color: 'var(--secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {new Date(post.date).toLocaleDateString()}
                            </div>
                            {post.description && (
                                <p style={{ color: 'var(--muted-foreground)' }}>{post.description}</p>
                            )}
                        </div>
                    ))}
                </div>
            </Section>
        </Container>
    );
}

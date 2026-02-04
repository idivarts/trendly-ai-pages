import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getBlogPosts } from '@/lib/blog';
import Link from 'next/link';

export default async function Home() {
  const posts = await getBlogPosts();
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <Section size="large" className="hero-section">
        <Container>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', letterSpacing: '-0.02em', background: 'linear-gradient(to right, var(--foreground), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', color: 'transparent' }}>
              The Future of AI is Here
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
              Trendly AI brings you the latest insights, trends, and analysis from the world of Artificial Intelligence.
              <br />Powered by advanced algorithms, curated for you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Button href="/blog" variant="primary">Read the Blog</Button>
              <Button href="/about" variant="outline">About Us</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section style={{ background: 'var(--background)' }}>
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem' }}>Latest Insights</h2>
            <Link href="/blog" style={{ color: 'var(--primary)', fontWeight: 500 }}>
              View all posts →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {latestPosts.map((post) => (
              <div key={post.slug} style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: '1rem', overflow: 'hidden', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <Link href={`/blog/${post.slug}`} style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', display: 'block' }}>
                    {post.title}
                  </Link>
                  <p style={{ color: 'var(--secondary)', fontSize: '1rem', lineHeight: 1.5, flex: 1 }}>
                    {post.description}
                  </p>
                  <div style={{ marginTop: '1.5rem' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 500, fontSize: '0.9rem' }}>Read Article</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

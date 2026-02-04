import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'About Us - Trendly',
    description: 'We connect brands and creators for seamless collaborations.',
};

export default function About() {
    return (
        <Container>
            <Section>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Who We Are</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '2rem', lineHeight: 1.8 }}>
                        Trendly is a leading influencer collaboration app designed to bridge the gap between brands and creators.
                        We believe that every brand, no matter how small, deserves to be heard, and every creator deserves to be paid fairly for their creativity.
                    </p>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem', lineHeight: 1.8 }}>
                        Our platform removes the middlemen, automated the chaotic process of finding, negotiating, and managing influencers,
                        allowing you to focus on what matters most: growing your business.
                    </p>

                    <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius)', background: 'var(--muted)' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Our Mission</h2>
                        <p style={{ fontSize: '1.1rem', opacity: 0.8 }}>
                            To democratize influencer marketing by making it accessible, transparent, and efficient for startups and SMBs worldwide.
                        </p>
                    </div>
                </div>
            </Section>
        </Container>
    );
}

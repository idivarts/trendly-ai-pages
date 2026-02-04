import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'Contact Us - Trendly',
    description: 'Get in touch with our team.',
};

export default function Contact() {
    return (
        <Container>
            <Section>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                    <div>
                        <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Get in Touch</h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem' }}>
                            Have questions? We'd love to hear from you. Reach out to our support team anytime.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>📍 Visit Us</h3>
                                <p style={{ color: 'var(--muted-foreground)' }}>56/2, Bosepukur Purbapara<br />Kasba, Kolkata - 107</p>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>📧 Email</h3>
                                <a href="mailto:support@idiv.in" style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>support@idiv.in</a>
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>📞 Phone</h3>
                                <a href="tel:+917604007156" style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>+91 7604007156</a>
                            </div>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                        <h2 style={{ marginBottom: '2rem' }}>Send a Message</h2>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                                <input type="text" style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--background)' }} placeholder="Your name" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                                <input type="email" style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--background)' }} placeholder="you@company.com" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
                                <textarea rows={4} style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--background)' }} placeholder="How can we help?" />
                            </div>
                            <Button type="button" variant="primary" style={{ marginTop: '1rem', justifyContent: 'center' }}>Send Message</Button>
                        </form>
                    </div>

                </div>
            </Section>
        </Container>
    );
}

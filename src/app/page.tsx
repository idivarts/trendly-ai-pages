import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Section className="hero-section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '50vw', height: '50vw', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.2, borderRadius: '50%', zIndex: -1 }}></div>
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '40vw', height: '40vw', background: 'var(--secondary)', filter: 'blur(150px)', opacity: 0.2, borderRadius: '50%', zIndex: -1 }}></div>

        <Container>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
              ✨ The #1 Platform for Micro-Influencers
            </div>
            <h1 className="gradient-text" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '2rem', letterSpacing: '-0.02em' }}>
              Find Powerful <br /> Micro Influencers <br /> to Grow Your Brand.
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
              Trendly is a one-stop solution for your next influencer marketing campaign. Register your brand today and start finding the right influencers.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button href="/contact" variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>Start Free Trial</Button>
              <Button href="/about-us" variant="outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>How it Works</Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats / Social Proof */}
      <Section size="small" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}>10k+</div>
              <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Micro-Influencers</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}>500+</div>
              <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Campaigns Launched</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}>3x</div>
              <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Higher Engagement</div>
            </div>
          </div>
        </Container>
      </Section>

      {/* How it Works */}
      <Section size="large">
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>How It Works?</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Launch your campaign in 4 simple steps.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { title: '1. Search', desc: 'Search Creators in your niche using our advanced discovery tool.' },
              { title: '2. Invite', desc: 'Create a campaign and invite influencers. We reach out on your behalf.' },
              { title: '3. Create', desc: 'Creators accept quotations and post content on social media.' },
              { title: '4. Pay', desc: 'Pay only after delivery is confirmed and live.' }
            ].map((step, i) => (
              <div key={i} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--primary)', opacity: 0.1, position: 'absolute', top: -10, right: 10 }}>{i + 1}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--muted-foreground)' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Features - Bento Grid Style */}
      <Section style={{ background: 'var(--muted)' }}>
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Powerful Features</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Everything you need to manage campaigns end-to-end.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', gridAutoRows: 'minmax(200px, auto)' }}>

            {/* Large Card */}
            <div className="glass" style={{ gridColumn: 'span 2', padding: '2.5rem', borderRadius: 'var(--radius)', background: 'var(--background)' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }} className="gradient-text">Advanced Discovery Filters</h3>
              <p style={{ fontSize: '1.1rem', color: 'var(--muted-foreground)', maxWidth: '500px' }}>
                Find the right influencers faster with data-driven insights. Filter by Demography, Content Niche, Average Views, and Engagement Rate.
              </p>
            </div>

            {/* Tall Card */}
            <div className="glass" style={{ gridRow: 'span 2', padding: '2.5rem', borderRadius: 'var(--radius)', background: 'var(--primary)', color: 'white' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Campaign Management</h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2rem' }}>
                Post your requirement once and let it reach the right influencers instantly.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Invite Multiple Influencers</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Manage Quotations</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Easy Shortlisting</li>
              </ul>
            </div>

            {/* Small Card */}
            <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', background: 'var(--background)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>In-App Chat</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Streamlined communication directly with creators.</p>
            </div>

            {/* Small Card */}
            <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', background: 'var(--background)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Secure Payments</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Funds are released only after work is delivered.</p>
            </div>

          </div>
        </Container>
      </Section>

      {/* Why Choose Us */}
      <Section size="large">
        <Container>
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Why Trendly?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Built for Startups</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Micro and mid-tier focus fits your unique budget and marketing goals.</p>
            </div>
            <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>Cost-Effective</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>Launch campaigns with real influencers without breaking the bank.</p>
            </div>
            <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Authentic Connections</h3>
              <p style={{ color: 'var(--muted-foreground)' }}>No more endless DM searches — find verified creators matched to your niche.</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Pricing Teaser */}
      <Section style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
        <Container>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--background)' }}>Simple Pricing</h2>
            <p style={{ fontSize: '1.25rem', opacity: 0.8 }}>Start for free, scale as you grow.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {['Starter', 'Growth', 'Pro', 'Enterprise'].map((plan) => (
              <div key={plan} style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{plan}</h3>
                <Button href="/pricing" variant="outline" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>View Details</Button>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section size="large" style={{ textAlign: 'center' }}>
        <Container>
          <h2 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '2rem' }}>Ready to go viral?</h2>
          <Button href="/contact" variant="primary" style={{ padding: '1.5rem 3rem', fontSize: '1.25rem', borderRadius: '3rem' }}>Get Started Now</Button>
        </Container>
      </Section>
    </>
  );
}

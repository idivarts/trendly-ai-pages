"use client";

import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Section from '@/components/ui/Section';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Section className="hero-section" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Floating Blobs (Background) */}
        <motion.div
          animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60vw', height: '60vw', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%', zIndex: -1 }}
        />
        <motion.div
          animate={{ x: [0, -40, 40, 0], y: [0, 60, -60, 0], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '50vw', height: '50vw', background: 'var(--secondary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%', zIndex: -1 }}
        />

        <Container>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <ScrollReveal direction="down" delay={0.1}>
              <div style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                ✨ The #1 Platform for Micro-Influencers
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="gradient-text" style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 800, lineHeight: 1.05, marginBottom: '2rem', letterSpacing: '-0.03em' }}>
                Find Powerful <br /> Micro Influencers <br /> to Grow Your Brand.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
                Trendly is a one-stop solution for your next influencer marketing campaign. Register your brand today and start finding the right influencers.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button href="/contact" variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>Start Free Trial</Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button href="/about-us" variant="outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>How it Works</Button>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      {/* Stats / Social Proof */}
      <Section size="small" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', textAlign: 'center' }}>
            <ScrollReveal delay={0.2} direction="up" style={{ width: 'auto' }}>
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}
                >
                  10k+
                </motion.div>
                <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Micro-Influencers</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.4} direction="up" style={{ width: 'auto' }}>
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring', delay: 0.1 }}
                  style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}
                >
                  500+
                </motion.div>
                <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Campaigns Launched</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.6} direction="up" style={{ width: 'auto' }}>
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring', delay: 0.2 }}
                  style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--foreground)' }}
                >
                  3x
                </motion.div>
                <div style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>Higher Engagement</div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      {/* How it Works */}
      <Section size="large">
        <Container>
          <ScrollReveal width="100%">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>How It Works?</h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Launch your campaign in 4 simple steps.</p>
            </div>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { title: '1. Search', desc: 'Search Creators in your niche using our advanced discovery tool.' },
              { title: '2. Invite', desc: 'Create a campaign and invite influencers. We reach out on your behalf.' },
              { title: '3. Create', desc: 'Creators accept quotations and post content on social media.' },
              { title: '4. Pay', desc: 'Pay only after delivery is confirmed and live.' }
            ].map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1} width="100%">
                <motion.div
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  className="glass"
                  style={{ padding: '2rem', borderRadius: 'var(--radius)', position: 'relative', overflow: 'hidden', height: '100%', transition: 'box-shadow 0.3s' }}
                >
                  <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--primary)', opacity: 0.1, position: 'absolute', top: -10, right: 10 }}>{i + 1}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>{step.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Features - Bento Grid Style */}
      <Section style={{ background: 'var(--muted)' }}>
        <Container>
          <ScrollReveal width="100%">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Powerful Features</h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Everything you need to manage campaigns end-to-end.</p>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', gridAutoRows: 'minmax(200px, auto)' }}>

            {/* Large Card */}
            <div style={{ gridColumn: 'span 2' }}>
              <ScrollReveal delay={0.1} width="100%" style={{ height: '100%' }}>
                <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius)', background: 'var(--background)', height: '100%' }}>
                  <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }} className="gradient-text">Advanced Discovery Filters</h3>
                  <p style={{ fontSize: '1.1rem', color: 'var(--muted-foreground)', maxWidth: '500px' }}>
                    Find the right influencers faster with data-driven insights. Filter by Demography, Content Niche, Average Views, and Engagement Rate.
                  </p>
                </motion.div>
              </ScrollReveal>
            </div>

            {/* Tall Card */}
            <div style={{ gridRow: 'span 2' }}>
              <ScrollReveal delay={0.2} width="100%" style={{ height: '100%' }}>
                <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius)', background: 'var(--primary)', color: 'white', height: '100%' }}>
                  <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Campaign Management</h3>
                  <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2rem' }}>
                    Post your requirement once and let it reach the right influencers instantly.
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Invite Multiple Influencers</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Manage Quotations</li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>✓ Easy Shortlisting</li>
                  </ul>
                </motion.div>
              </ScrollReveal>
            </div>

            {/* Small Card */}
            <div>
              <ScrollReveal delay={0.3} width="100%" style={{ height: '100%' }}>
                <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', background: 'var(--background)', height: '100%' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>In-App Chat</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>Streamlined communication directly with creators.</p>
                </motion.div>
              </ScrollReveal>
            </div>

            {/* Small Card */}
            <div>
              <ScrollReveal delay={0.4} width="100%" style={{ height: '100%' }}>
                <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', background: 'var(--background)', height: '100%' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Secure Payments</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>Funds are released only after work is delivered.</p>
                </motion.div>
              </ScrollReveal>
            </div>

          </div>
        </Container>
      </Section>

      {/* Why Choose Us */}
      <Section size="large">
        <Container>
          <ScrollReveal width="100%" direction="down">
            <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Why Trendly?</h2>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <ScrollReveal delay={0.1} width="100%">
              <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Built for Startups</h3>
                <p style={{ color: 'var(--muted-foreground)' }}>Micro and mid-tier focus fits your unique budget and marketing goals.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2} width="100%">
              <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>Cost-Effective</h3>
                <p style={{ color: 'var(--muted-foreground)' }}>Launch campaigns with real influencers without breaking the bank.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3} width="100%">
              <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Authentic Connections</h3>
                <p style={{ color: 'var(--muted-foreground)' }}>No more endless DM searches — find verified creators matched to your niche.</p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      {/* Pricing Teaser */}
      <Section style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
        <Container>
          <ScrollReveal width="100%">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--background)' }}>Simple Pricing</h2>
              <p style={{ fontSize: '1.25rem', opacity: 0.8 }}>Start for free, scale as you grow.</p>
            </div>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {['Starter', 'Growth', 'Pro', 'Enterprise'].map((plan, i) => (
              <ScrollReveal key={plan} delay={i * 0.1} width="100%">
                <div style={{ padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{plan}</h3>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button href="/pricing" variant="outline" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>View Details</Button>
                  </motion.div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section size="large" style={{ textAlign: 'center' }}>
        <Container>
          <ScrollReveal width="100%">
            <h2 className="gradient-text" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', marginBottom: '2rem' }}>Ready to go viral?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2} width="100%">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button href="/contact" variant="primary" style={{ padding: '1.5rem 3rem', fontSize: '1.25rem', borderRadius: '3rem' }}>Get Started Now</Button>
            </motion.div>
          </ScrollReveal>
        </Container>
      </Section>
    </>
  );
}

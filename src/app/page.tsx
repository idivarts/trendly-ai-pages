"use client";

import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Section from '@/components/ui/Section';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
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
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '2rem', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}
            >
              ✨ The #1 Platform for Micro-Influencers
            </motion.div>

            <div style={{ minHeight: '180px', marginBottom: '1rem' }}>
              <h1 className="gradient-text" style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
                <motion.span
                  initial={{ opacity: 0, y: 50, scale: 2 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0, ease: [0.34, 1.3, 0.64, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  Find Powerful
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 50, scale: 2 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.3, 0.64, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  Micro Influencers
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 50, scale: 2 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.34, 1.3, 0.64, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  to Grow Your Brand.
                </motion.span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}
            >
              Trendly is a one-stop solution for your next influencer marketing campaign. Register your brand today and start finding the right influencers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button href="/contact" variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>Start Free Trial</Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button href="/about-us" variant="outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: '2rem' }}>How it Works</Button>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Stats / Social Proof */}
      {/* Kept simplistic to balance the animations elsewhere. Could add marquee later if requested. */}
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

      {/* How it Works - Sticky Stacking Cards */}
      <Section size="large" style={{ position: 'relative' }}>
        {/* Background decoration line */}
        <div style={{ position: 'absolute', top: 0, left: '50%', width: '1px', height: '100%', background: 'linear-gradient(to bottom, transparent, var(--primary), transparent)', opacity: 0.2, zIndex: 0 }} />

        <Container>
          <ScrollReveal width="100%">
            <div style={{ textAlign: 'center', marginBottom: '6rem', position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>How It Works?</h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Launch your campaign in 4 simple steps.</p>
            </div>
          </ScrollReveal>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {[
              { title: '1. Search', desc: 'Search Creators in your niche using our advanced discovery tool.', color: 'var(--background)' },
              { title: '2. Invite', desc: 'Create a campaign and invite influencers. We reach out on your behalf.', color: 'var(--muted)' },
              { title: '3. Create', desc: 'Creators accept quotations and post content on social media.', color: 'var(--background)' },
              { title: '4. Pay', desc: 'Pay only after delivery is confirmed and live.', color: 'var(--muted)' }
            ].map((step, i) => (
              <div
                key={i}
                style={{
                  position: 'sticky',
                  top: `calc(15vh + ${i * 20}px)`, // Slight offset for stacking effect
                  marginBottom: '10vh', // Spacing for scrolling
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: '100%',
                    maxWidth: '600px',
                    padding: '3rem',
                    borderRadius: '2rem',
                    background: step.color, // Alternating backgrounds for contrast
                    border: '1px solid var(--border)',
                    boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Giant Number Background */}
                  <div style={{ fontSize: '12rem', fontWeight: 900, color: 'var(--foreground)', opacity: 0.03, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 0, pointerEvents: 'none' }}>
                    {i + 1}
                  </div>

                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>{step.title}</h3>
                    <p style={{ fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--muted-foreground)' }}>{step.desc}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Features - Bento Grid with Spotlight */}
      <Section style={{ background: 'var(--muted)' }}>
        <Container>
          <ScrollReveal width="100%">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Powerful Features</h2>
              <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Everything you need to manage campaigns end-to-end.</p>
            </div>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', gridAutoRows: 'minmax(250px, auto)' }}>

            {/* Large Card */}
            <div style={{ gridColumn: 'span 2' }}>
              <SpotlightCard className="rounded-[var(--radius)] bg-[var(--background)] h-full">
                <div style={{ padding: '2.5rem', height: '100%' }}>
                  <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }} className="gradient-text">Advanced Discovery Filters</h3>
                  <p style={{ fontSize: '1.1rem', color: 'var(--muted-foreground)', maxWidth: '500px' }}>
                    Find the right influencers faster with data-driven insights. Filter by Demography, Content Niche, Average Views, and Engagement Rate.
                  </p>
                </div>
              </SpotlightCard>
            </div>

            {/* Tall Card */}
            <div style={{ gridRow: 'span 2' }}>
              <SpotlightCard className="rounded-[var(--radius)] bg-[var(--primary)] h-full" spotlightColor="rgba(255,255,255,0.3)">
                <div style={{ padding: '2.5rem', height: '100%', color: 'white' }}>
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
              </SpotlightCard>
            </div>

            {/* Small Card */}
            <div>
              <SpotlightCard className="rounded-[var(--radius)] bg-[var(--background)] h-full">
                <div style={{ padding: '2rem', height: '100%' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>In-App Chat</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>Streamlined communication directly with creators.</p>
                </div>
              </SpotlightCard>
            </div>

            {/* Small Card */}
            <div>
              <SpotlightCard className="rounded-[var(--radius)] bg-[var(--background)] h-full">
                <div style={{ padding: '2rem', height: '100%' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Secure Payments</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>Funds are released only after work is delivered.</p>
                </div>
              </SpotlightCard>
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
          {/* Text Scramble Reprise for Footer */}
          <div style={{ marginBottom: '2rem' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)' }}>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ display: 'inline-block' }}
              >
                Ready to go viral?
              </motion.span>
            </h2>
          </div>

          <ScrollReveal delay={0.4} width="100%">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button href="/contact" variant="primary" style={{ padding: '1.5rem 3rem', fontSize: '1.25rem', borderRadius: '3rem' }}>Get Started Now</Button>
            </motion.div>
          </ScrollReveal>
        </Container>
      </Section>
    </>
  );
}

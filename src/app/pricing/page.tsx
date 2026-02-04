import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'Pricing - Trendly',
    description: 'Flexible pricing plans for brands of all sizes.',
};

export default function Pricing() {
    const plans = [
        {
            name: 'Starter',
            price: 'Free',
            features: [
                'Unlimited Influencer Browsing',
                'Unlimited Invitations',
                '5 influencer unlocks',
                'Upto 1 Campaign',
                'Max One Hiring'
            ],
            cta: 'Start Free',
            href: 'https://brands.trendly.now/'
        },
        {
            name: 'Growth',
            price: 'Standard',
            popular: true,
            features: [
                'Basic Influencer Filters',
                'Upto 50 influencer unlocks',
                '5 Collaboration posting',
                'Upto 8 Hiring (Contracts)',
                'One Free Collaboration Boosting'
            ],
            cta: 'Get Started',
            href: 'https://brands.trendly.now/'
        },
        {
            name: 'Pro',
            price: 'Premium',
            features: [
                'Advanced Discovery Tools',
                '5 Free Collaboration Boosting',
                'Unlimited Collaboration Postings',
                'Unlimited Hirings',
                'Advanced Customer Support'
            ],
            cta: 'Get Started',
            href: 'https://brands.trendly.now/'
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            features: [
                'Discovery with no Limits',
                'Access 250 million+ Influencers',
                'Direct access to Modash / Phyllo',
                'End to End Hiring Support',
                'Guaranteed Recovery Support'
            ],
            cta: 'Contact Us',
            href: 'mailto:support@idiv.in'
        }
    ];

    return (
        <>
            <Section className="gradient-text" style={{ textAlign: 'center', paddingBottom: '2rem' }}>
                <Container>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Simple, Transparent Pricing</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>Choose the plan that fits your growth.</p>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                        {plans.map((plan) => (
                            <div key={plan.name} className="glass" style={{
                                padding: '2.5rem',
                                borderRadius: 'var(--radius)',
                                border: plan.popular ? '2px solid var(--primary)' : '1px solid var(--border)',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                {plan.popular && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '-12px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: 'var(--primary)',
                                        color: 'white',
                                        padding: '0.25rem 1rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600
                                    }}>
                                        Most Popular
                                    </div>
                                )}
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>{plan.price}</div>

                                <ul style={{ listStyle: 'none', marginBottom: '2.5rem', flex: 1 }}>
                                    {plan.features.map((feat, i) => (
                                        <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', color: 'var(--muted-foreground)' }}>
                                            <span style={{ color: 'var(--primary)' }}>✓</span> {feat}
                                        </li>
                                    ))}
                                </ul>

                                <Button href={plan.href} variant={plan.popular ? 'primary' : 'outline'} style={{ width: '100%', justifyContent: 'center' }}>
                                    {plan.cta}
                                </Button>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}

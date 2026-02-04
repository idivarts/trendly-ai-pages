import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'Terms and Conditions - Trendly',
    description: 'Terms and Conditions for Brands using Trendly.',
};

export default function TermsAndConditions() {
    return (
        <Container>
            <Section>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Terms and Conditions for Brands</h1>
                    <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>Updated on 10th April</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <p>
                            Welcome to Trendly! These Terms and Conditions (“Terms”) govern your use of the Trendly platform (“Platform”), operated by IDIVARTS SOLUTIONS PVT LTD (“we,” “us,” “our”). By accessing or using the Platform, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, please do not use the Platform.
                        </p>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Platform Use</h2>
                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>1.1 Eligibility</h5>
                            <p>You must be at least 18 years of age and legally capable of entering into a binding contract under Indian law to use our services.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>1.2 Account Registration</h5>
                            <p>Brands must create an account to access the Platform’s features. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>1.3 Account Security</h5>
                            <p>You are responsible for maintaining the confidentiality of your account credentials and are liable for all activities conducted through your account.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Payment Terms</h2>
                            <p>All payments are processed securely via Razorpay. We accept UPI, credit/debit cards, and other payment methods supported by Razorpay.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>2.1 Subscription & Access</h5>
                            <p>Access to brand features on Trendly is subscription-based. Your subscription gives you access to collaboration features as per the chosen plan.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>2.2 Refund & Cancellation Policy</h5>
                            <p>We do not offer any refunds or accept cancellations for any purchases or subscriptions made on our platform. All payments are final.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>2.3 User Responsibilities</h5>
                            <p>Users must ensure that their personal details are accurate and agree not to misuse the platform in any unlawful or unauthorized manner.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Posting Collaborations</h2>
                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>2.1 Collaboration Listings</h5>
                            <p>Brands can post collaboration opportunities on the Platform. Listings must be accurate and not misleading. You agree to provide clear terms, including compensation details, project scope, and timelines.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>2.2 Compensation and Payment</h5>
                            <p>You agree to honor the compensation terms specified in your collaboration listings. Payments must be made through the Platform’s secure payment system.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Prohibited Activities</h2>
                            <p>Brands must not:</p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                                <li>Post false or misleading information.</li>
                                <li>Engage in any unlawful activities.</li>
                                <li>Use the Platform for purposes other than intended.</li>
                                <li>Violate any applicable laws or regulations.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Termination</h2>
                            <p>We reserve the right to suspend or terminate your account if you violate these Terms or engage in any conduct detrimental to the Platform or other users.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Liability</h2>
                            <p>We do not guarantee the successful completion of collaborations or the quality of work provided by influencers. We are not liable for any damages or disputes arising from interactions on the Platform.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Changes to Terms</h2>
                            <p>We may update these Terms from time to time. We will notify you of any changes by posting the new Terms on the Platform. Your continued use of the Platform after any such changes constitutes your acceptance of the new Terms.</p>
                        </section>
                    </div>
                </div>
            </Section>
        </Container>
    );
}

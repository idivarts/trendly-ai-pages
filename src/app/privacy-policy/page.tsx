import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'Privacy Policy - Trendly',
    description: 'Privacy Policy for Brands using Trendly.',
};

export default function PrivacyPolicy() {
    return (
        <Container>
            <Section>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Privacy Policy for Brands</h1>
                    <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>Updated on 10th April</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <p>
                            At Trendly, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Trendly platform (“Platform”). By accessing or using the Platform, you consent to the collection and use of your information as described in this policy.
                        </p>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Information We Collect</h2>
                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>Personal Information</h5>
                            <p>We collect personal information that you provide when registering an account, such as your name, email address, company name, and contact information.</p>

                            <h5 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '1rem' }}>Usage Information</h5>
                            <p>We collect information about your interactions with the Platform, including your IP address, device information, and browsing activities.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>How We Use Your Information</h2>
                            <p>We use the information we collect to:</p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                                <li>Manage your account and subscription</li>
                                <li>Provide and improve the Platform.</li>
                                <li>Facilitate collaboration opportunities.</li>
                                <li>Communicate with you about your account and activities on the Platform.</li>
                                <li>Ensure compliance with our Terms and Conditions.</li>
                                <li>Send important updates and information</li>
                            </ul>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Information Sharing</h2>
                            <p>We may share your information with:</p>
                            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                                <li>Razorpay, to securely process payments</li>
                                <li>Other Service providers that help us operate the Platform.</li>
                                <li>Other users as part of the collaboration process.</li>
                                <li>Law enforcement or regulatory agencies if required by law.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Security</h2>
                            <p>We implement reasonable security measures to protect your information. However, no method of transmission over the internet or electronic storage is completely secure.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Third-Party Links</h2>
                            <p>Our website may contain links to external sites. We are not responsible for the privacy practices of such sites.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Changes to This Privacy Policy</h2>
                            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on the Platform. Your continued use of the Platform after any such changes constitutes your acceptance of the new Privacy Policy.</p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Contact Us</h2>
                            <p>If you have any questions or concerns about this privacy policy, contact us at: <a href="mailto:support@idiv.in" style={{ color: 'var(--primary)' }}>support@idiv.in</a></p>
                        </section>
                    </div>
                </div>
            </Section>
        </Container>
    );
}

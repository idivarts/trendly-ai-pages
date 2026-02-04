import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';

export const metadata = {
    title: 'Data Deletion Instructions - Trendly',
    description: 'Instructions for deleting your Facebook data from Trendly.',
};

export default function DataDeletion() {
    return (
        <Container>
            <Section>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Data Deletion Instructions</h1>
                    <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>Updated on 31st July, 2025</p>

                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                        In accordance with Facebook’s Platform Policies, users of the Trendly mobile app (for both Brands and Influencers) can request deletion of their data collected via Facebook Login. If you wish to delete your Facebook-related data from Trendly, please follow the steps below:
                    </p>

                    <section style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Option 1: In-App Request</h2>
                        <ol style={{ listStyle: 'decimal', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                            <li>Open the Trendly app (Brands or Influencers).</li>
                            <li>Go to <strong>Settings</strong>.</li>
                            <li>Tap on <strong>Account & Privacy</strong>.</li>
                            <li>Select <strong>Delete Facebook Data</strong>.</li>
                            <li>Confirm your request.</li>
                        </ol>
                        <p style={{ marginTop: '1rem' }}>Once submitted, we will remove all data associated with your Facebook account from our servers within 7 business days.</p>
                    </section>

                    <section>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Option 2: Manual Request</h2>
                        <p style={{ marginBottom: '1rem' }}>If you are unable to access the app or prefer to contact us directly:</p>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                            <li>Send an email to <a href="mailto:support@trendly.now" style={{ color: 'var(--primary)' }}>support@trendly.now</a> with the subject: <strong>Facebook Data Deletion Request</strong>.</li>
                            <li>Please include your registered email address and mention that you want to delete data associated with your Facebook login.</li>
                        </ul>
                        <p style={{ marginTop: '1rem' }}>We will verify the request and delete the data within 7 business days.</p>
                        <p style={{ marginTop: '1rem' }}>If you have any further questions, feel free to contact us at <a href="mailto:support@trendly.pro" style={{ color: 'var(--primary)' }}>support@trendly.pro</a>.</p>
                    </section>

                </div>
            </Section>
        </Container>
    );
}

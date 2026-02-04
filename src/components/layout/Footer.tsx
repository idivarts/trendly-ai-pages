import Image from 'next/image';
import Link from 'next/link';
import Container from '../ui/Container';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <Container>
                <div className={styles.content}>
                    <div className={styles.column}>
                        <div style={{ position: 'relative', width: '100px', height: '30px', marginBottom: '1rem' }}>
                            <Image
                                src="/logo.avif"
                                alt="Trendly AI"
                                fill
                                style={{ objectFit: 'contain', objectPosition: 'left' }}
                                unoptimized
                            />
                        </div>
                        <p style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>
                            Your source for AI trends and insights.
                        </p>
                    </div>
                    <div className={styles.column}>
                        <h3>Links</h3>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/blogs">Blog</Link></li>
                            <li><Link href="/about-us">About</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3>Legal</h3>
                        <ul>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.bottom}>
                    &copy; {new Date().getFullYear()} Trendly AI. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}

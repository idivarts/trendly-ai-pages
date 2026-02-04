import Image from 'next/image';
import Link from 'next/link';
import Container from '../ui/Container';
import styles from './Footer.module.css';

// Using FontAwesome icons (loaded via CDN in layout or simple placeholders for now)
// Since we don't have font-awesome installed, I will use text links or simple unicode/svg placeholders. 
// Ideally I'd use react-icons but let's stick to simple text/svgs for zero-dep.
// For now, I will use the names as text or simple emoji if suitable, or just text labels.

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
                        <h3>Company</h3>
                        <ul>
                            <li><Link href="/about-us">About</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                            <li><a href="https://creators.trendly.now/" target="_blank" rel="noopener noreferrer">Influencer Pages</a></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3>Docs</h3>
                        <ul>
                            <li><Link href="/blogs">All Blogs</Link></li>
                            <li><Link href="/blogs/general-blogs">General Posts</Link></li>
                            <li><Link href="/blogs/how-to-do-blogs">How To Do Posts</Link></li>
                            <li><a href="https://fallacious-dragon-7a2.notion.site/Trendly-Roadmap-24642d5f1701808db85ed6a8d8995ea3" target="_blank" rel="noopener noreferrer">Roadmap</a></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3>Legal</h3>
                        <ul>
                            <li><Link href="/terms-and-condition">Terms and Conditions</Link></li>
                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link href="/data-deletion-instruction-page">Data Deletion Instructions</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h3>Download</h3>
                        <ul>
                            <li><a href="https://apps.apple.com/app/trendly-find-influencers/id6736949941" target="_blank" rel="noopener noreferrer">iOS App</a></li>
                            <li><a href="https://amzn.openinapp.link/brands-app" target="_blank" rel="noopener noreferrer">Android App</a></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom} style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>

                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="https://www.facebook.com/trendly.for.brands/" target="_blank" rel="noopener noreferrer">Facebook</a>
                        <a href="https://www.instagram.com/trendly_for_brands" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://www.linkedin.com/showcase/105144641" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://www.producthunt.com/products/trendly" target="_blank" rel="noopener noreferrer">Product Hunt</a>
                        <a href="https://rahul-trendly.medium.com/" target="_blank" rel="noopener noreferrer">Medium</a>
                        <a href="https://wellfound.com/company/trendly-now" target="_blank" rel="noopener noreferrer">AngelList</a>
                        <a href="https://www.crunchbase.com/organization/trendly-1905#overview" target="_blank" rel="noopener noreferrer">Crunchbase</a>
                    </div>

                    <div style={{ opacity: 0.7 }}>
                        © Copyright by IDIVARTS SOLUTIONS PVT LTD
                    </div>
                </div>
            </Container>
        </footer>
    );
}

import Image from 'next/image';
import Link from 'next/link';
import Button from '../ui/Button';
import Container from '../ui/Container';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <Container>
                <nav className={styles.nav}>
                    <Link href="/" className={styles.logo}>
                        <div style={{ position: 'relative', width: '120px', height: '40px' }}>
                            <Image
                                src="/logo.avif"
                                alt="Trendly AI"
                                fill
                                style={{ objectFit: 'contain', objectPosition: 'left' }}
                                priority
                                unoptimized
                            />
                        </div>
                    </Link>
                    <div className={styles.links}>
                        <Link href="/" className={styles.link}>Home</Link>
                        <Link href="/blogs" className={styles.link}>Blog</Link>
                        <Link href="/about-us" className={styles.link}>About</Link>
                        <Button href="/contact" variant="primary">Get Started</Button>
                    </div>
                </nav>
            </Container>
        </header>
    );
}

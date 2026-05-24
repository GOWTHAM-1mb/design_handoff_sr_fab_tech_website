import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="notfound">
        <div className="mono-tag">— Error · 404 · Off-pattern</div>
        <h1>
          Off the <em>workshop floor.</em>
        </h1>
        <p>
          The page you&apos;re looking for has wandered out of the catalog. Try the catalog itself, or
          start a conversation with our partnerships desk.
        </p>
        <div style={{ display: 'inline-flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button href="/" variant="primary">
            Back to home
          </Button>
          <Button href="/products" variant="secondary">
            See the catalog
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}

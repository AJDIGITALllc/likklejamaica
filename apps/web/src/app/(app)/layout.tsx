import Link from 'next/link';
import './globals.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body>
        <nav style={{display:'flex',gap:16,padding:12,borderBottom:'1px solid #eee'}}>
          <Link href='/'>Home</Link>
          <Link href='/deals'>Deals</Link>
          <Link href='/checkout'>Checkout</Link>
          <Link href='/merchant'>Merchant</Link>
          <Link href='/admin'>Admin</Link>
        </nav>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}

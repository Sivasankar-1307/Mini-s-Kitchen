import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileBottomCTA } from '@/components/MobileBottomCTA';
import { CookieBanner } from '@/components/CookieBanner';
import { CartProvider } from '@/context/CartContext';
import { CartDrawer } from '@/components/CartDrawer';
import { PWARegister } from '@/components/PWARegister';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Mini's Kitchen | Authentic Indian Food, Catering & Party Orders in Belgium",
  description: "Mini's Kitchen offers authentic homestyle Indian takeaway food, event catering (10 to 1000+ guests), and custom party orders across Belgium and surrounding areas.",
  manifest: '/manifest.json',
   verification: {
    google: "ehtOg7Z2V17pPkyAc_KuZgLaJpt2irDut2B_nKxE2IU",
  },
  keywords: [
    "Mini's Kitchen",
    "Indian food Belgium",
    "Indian takeaway Belgium",
    "Indian catering Belgium",
    "Party orders Indian food",
    "Authentic Indian cuisine",
    "Indian catering Brussels",
    "Indian catering Antwerp"
  ],
  authors: [{ name: "Mini's Kitchen" }],
  icons: {
    icon: '/images/logo.jpg',
    shortcut: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  openGraph: {
    title: "Mini's Kitchen | Authentic Indian Flavors in Europe",
    description: "Homestyle Indian takeaway, festival catering, and party orders in Belgium.",
    url: 'https://minis-kitchen.be',
    siteName: "Mini's Kitchen",
    images: [
      {
        url: '/images/logo.jpg',
        width: 800,
        height: 800,
        alt: "Mini's Kitchen Logo",
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Mini's Kitchen",
    "url": "https://minis-kitchen.vercel.app/",
    "logo": "https://minis-kitchen.vercel.app/images/logo.jpg",
    "image": "https://minis-kitchen.vercel.app/images/logo.jpg",
    "description":
      "Mini's Kitchen offers authentic Indian food, homemade takeaway, catering and party orders in Belgium.",
    "servesCuisine": "Indian"
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3B1C47" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="default"
        />
        <meta
          name="apple-mobile-web-app-title"
          content="Mini's Kitchen"
        />
        <link
          rel="icon"
          href="/images/logo.jpg"
          type="image/jpeg"
          sizes="any"
        />
        <link
          rel="shortcut icon"
          href="/images/logo.jpg"
          type="image/jpeg"
        />
        <link rel="apple-touch-icon" href="/images/logo.jpg" />
      </head>

      <body className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2D1236] antialiased selection:bg-[#E85D04]/20 selection:text-[#E85D04]">
        <CartProvider>
          {/* PWA Service Worker Registration */}
          <PWARegister />

          {/* Navigation Header */}
          <Header />

          {/* Main Content Viewport */}
          <main className="flex-1 pb-20 md:pb-0">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Fixed Mobile Bottom CTA Bar */}
          <MobileBottomCTA />

          {/* Shopping Cart Drawer */}
          <CartDrawer />

          {/* Global Cookie Consent Banner & Preferences Modal */}
          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  );
}

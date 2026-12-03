export const metadata = {
  title: { absolute: 'Admin | Smartvings' },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }) {
  return <main className="min-h-screen bg-background text-foreground">{children}</main>;
}

export const metadata = {
  title: "AccessGuard — Smart Door IoT Dashboard",
  description: "Dashboard monitoring Smart Door Lock IoT via Backend Go REST API",
  icons: {
    icon: '/logoSmartDoor.png',  // ← tambah ini
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

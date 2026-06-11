// Account section uses the global ShopShell (Header + Footer).
// Individual pages handle their own auth redirect if protected.
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

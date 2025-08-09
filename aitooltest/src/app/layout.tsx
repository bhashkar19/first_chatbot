import "./globals.css";
import { AuthProvider } from "../lib/contexts/AuthContext";
import { DeepgramContextProvider } from "../lib/contexts/DeepgramContext";
import UserDropdown from "./components/UserDropdown";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <DeepgramContextProvider>
            <header className="w-full bg-white border-b shadow-sm py-3 px-6 flex items-center justify-between">
              <a href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Elara</a>
              <div className="flex items-center gap-4">
                <UserDropdown />
              </div>
            </header>
            <main>{children}</main>
          </DeepgramContextProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

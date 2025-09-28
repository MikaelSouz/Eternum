import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and branding */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-4 animate-gentle-float">
            <div className="w-8 h-8 bg-gradient-secondary rounded-lg"></div>
          </div>
          <h1 className="text-3xl font-crimson font-semibold text-white mb-2">
            ETERNUM
          </h1>
          <p className="text-white/80 text-sm">
            Sistema para Pastores e Pregadores
          </p>
        </div>

        {/* Auth card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-strong p-8 animate-fade-in-up">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-crimson font-semibold text-foreground mb-2">
              {title}
            </h2>
            <p className="text-muted-foreground">
              {subtitle}
            </p>
          </div>
          
          {children}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white/60 text-sm">
          © 2024 ETERNUM. Todos os direitos reservados.
        </div>
      </div>
    </div>
  );
}
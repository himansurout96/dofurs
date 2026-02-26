import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="separator">
      <div className="section-shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <BrandLogo compact className="h-auto w-[180px]" />
          <p className="text-sm text-slate">Premium Pet Services. Simplified.</p>
        </div>
        <div className="space-y-1 text-sm text-slate md:text-right">
          <p>© {new Date().getFullYear()} dofurs. All rights reserved.</p>
          <p>Instagram · X · LinkedIn</p>
        </div>
      </div>
    </footer>
  );
}

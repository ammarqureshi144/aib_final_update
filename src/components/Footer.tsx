import { Link } from "@tanstack/react-router";
import { Phone, Mail } from "lucide-react";
import fullLogo from "@/assets/full-logo.jpg";

export function Footer() {
  return (
    <footer className="mt-24">
      <div className="bg-gradient-hero text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="mb-4 inline-block overflow-hidden rounded-xl bg-white/95 p-3 shadow-card">
                <img src={fullLogo} alt="Simple Connect — AIB Communications" className="h-14 w-auto object-contain" />
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/85">
                Your trusted partner for connecting your home with the best Internet, TV,
                Mobile, and Home Security services from leading nationwide providers.
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-yellow">Contact</h4>
              <a href="tel:8886529992" className="mb-2 flex items-center gap-2 text-sm hover:text-yellow">
                <Phone className="h-4 w-4" /> 888-652-9992
              </a>
              <a href="mailto:info@aibcommunications.com" className="flex items-center gap-2 text-sm hover:text-yellow">
                <Mail className="h-4 w-4" /> info@aibcommunications.com
              </a>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-yellow">Disclaimer</h4>
              <p className="text-xs leading-relaxed text-primary-foreground/75">
                AIB Communications is an authorized reseller. All offers are subject to change
                and availability in your area. Pricing, channels, speeds may vary by location.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-footer">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-muted-foreground sm:px-6 md:flex-row lg:px-8">
          <p>© 2025 AIB Communications. All rights reserved.</p>
          <p className="font-semibold">Powered by Go Advertising LLC</p>
          <div className="flex gap-5">
            <Link to="/terms" className="hover:text-pink">Terms & Conditions</Link>
            <Link to="/privacy" className="hover:text-pink">Privacy Policy</Link>
            <Link to="/ccpa" className="hover:text-pink">California Audience</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

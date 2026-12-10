import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { FAMILY_HELP_HUB_PATH, INTERVENTION_HUB_PATH, serviceRegions } from "@/data/westernInterventions";

const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border" role="contentinfo">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-block">
              <img src={logo} alt="No More Enabling" className="h-16 w-auto rounded" />
            </Link>
            <p className="mt-4 text-muted-foreground max-w-md">
              Practical guidance for families trying to respond to addiction with clearer boundaries,
              steadier decisions, and less chaos.
            </p>
            <nav className="flex gap-4 mt-6" aria-label="Social media links">
              <a href="https://www.tiktok.com/@mattbrowninterventionist" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Follow us on TikTok">
                <TikTokIcon size={20} />
              </a>
              <a href="https://www.instagram.com/mattbrowninterventionist/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Follow us on Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/mbrownsober" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Follow us on Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.youtube.com/@ThePartyWreckers" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Subscribe to our YouTube channel">
                <Youtube size={20} />
              </a>
            </nav>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <h4 className="font-serif text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/articles" className="text-muted-foreground hover:text-foreground transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link to="/work-with-matt" className="text-muted-foreground hover:text-foreground transition-colors">
                  Work With Matt
                </Link>
              </li>
              <li>
                <Link to="/intervention-help" className="text-muted-foreground hover:text-foreground transition-colors">
                  Intervention Help
                </Link>
              </li>
              <li>
                <Link to="/family-addiction-coaching" className="text-muted-foreground hover:text-foreground transition-colors">
                  Family Coaching
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/press" className="text-muted-foreground hover:text-foreground transition-colors">
                  Press & Media
                </Link>
              </li>
              <li>
                <a href="mailto:matt@nomoreenabling.com" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/advertise" className="text-muted-foreground hover:text-foreground transition-colors">
                  Advertise
                </Link>
              </li>
              <li>
                <Link to="/advertise/media-kit" className="text-muted-foreground hover:text-foreground transition-colors">
                  For Treatment Centers & Recovery Brands
                </Link>
              </li>
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal links">
            <h4 className="font-serif text-lg font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <nav aria-label="Intervention services and family help by location" className="border-t border-border mt-10 pt-8">
          <h3 className="font-serif text-lg font-bold text-foreground">
            <Link to={INTERVENTION_HUB_PATH} className="hover:text-primary transition-colors">
              In-person interventions across the U.S. and Western Canada
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Matt Brown is based in Oregon and travels to families nationwide. State, province and city guides:
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {serviceRegions.map((state) => (
              <li key={state.slug}>
                <Link to={`${INTERVENTION_HUB_PATH}/${state.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {state.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link to={FAMILY_HELP_HUB_PATH} className="font-medium text-foreground hover:text-primary transition-colors">
              Family addiction help by city
            </Link>
            <Link to="/help-for-parents" className="font-medium text-foreground hover:text-primary transition-colors">
              Help for parents
            </Link>
            <Link to="/helping-or-enabling" className="font-medium text-foreground hover:text-primary transition-colors">
              Enabling: helping or enabling check
            </Link>
          </p>
        </nav>

        <div className="border-t border-border mt-10 pt-8 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} No More Enabling. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

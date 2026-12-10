import { useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@/assets/logo.jpg";
import { trackGAConversion } from "@/lib/gaConversions";
import { withOwnedUtm } from "@/lib/ownedLinks";
import PhoneCallButton from "@/components/PhoneCallButton";
import WhatsAppButton from "@/components/WhatsAppButton";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Start Here", href: "/start-here" },
    { name: "Answers", href: "/answers" },
    { name: "Articles", href: "/articles" },
    { name: "Free Tools", href: "/tools" },
    { name: "Work With Matt", href: "/work-with-matt" },
    { name: "Advertise", href: "/advertise/media-kit" },
    { name: "About", href: "/about" },
  ];

  const familyResources = [
    { name: "Family Situation Assessment", href: "/family-situation-assessment", highlight: true },
    { name: "Family Addiction Answers", href: "/answers", highlight: true },
    { name: "Enabling Answer Center", href: "/enabling-answer-center", highlight: true },
    { name: "Addiction Family Glossary", href: "/glossary", highlight: true },
    { name: "Family Addiction Help", href: "/family-addiction-help", highlight: true },
    { name: "Help for Parents", href: "/help-for-parents", highlight: true },
    { name: "Intervention Help", href: "/intervention-help", highlight: true },
    { name: "Interventions by Location", href: "/intervention-services", highlight: true },
    { name: "Family Addiction Coaching", href: "/family-addiction-coaching", highlight: true },
    { name: "Guided Topic Hubs", href: "/topic-hubs", highlight: true },
    { name: "For Treatment Centers & Recovery Brands", href: "/advertise/media-kit", highlight: true },
    { name: "Free Boundaries Course", href: "/boundaries-course", highlight: false },
    { name: "Helping or Enabling? Tool", href: "/helping-or-enabling" },
    { name: "The Enabling Mirror (interactive)", href: "/the-mirror" },
    { name: "Signs You Need Professional Help", href: "/professional-guidance-signs" },
    { name: "Why Families Need Support", href: "/why-families-need-support" },
    { name: "A Grounding Reminder", href: "/grounding-reminder" },
    { name: "Family System Notes", href: "/family-system-notes" },
    { name: "Family Support Guide", href: "/family-support-guide" },
  ];
  const familySquaresHref = withOwnedUtm("https://soberhelpline.com", {
    medium: "header_nav",
    campaign: "family_squares",
    content: "family_support_forum",
  });
  const trackFamilySquaresClick = () => {
    trackGAConversion("family_squares_click", {
      source: "header_nav",
    });
  };

  const scrollToNewsletter = () => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToNewsletter: true } });
    } else {
      const element = document.getElementById('newsletter');
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border" role="banner"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          menuToggleRef.current?.focus();
        }
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="No More Enabling" className="h-12 md:h-14 w-auto rounded" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden 2xl:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                {link.name}
              </Link>
            ))}
            
            {/* Family Education Resources Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium">
                Family Education Resources
                <ChevronDown size={16} />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-background border border-border shadow-lg z-50">
                {familyResources.map((resource) => (
                  <DropdownMenuItem key={resource.name} asChild>
                    <Link
                      to={resource.href}
                      className={`cursor-pointer ${resource.highlight ? 'text-primary font-semibold' : ''}`}
                    >
                      {resource.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem asChild>
                  <a
                    href={familySquaresHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer text-primary"
                    onClick={trackFamilySquaresClick}
                  >
                    Family Support Forum
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden 2xl:flex items-center gap-2">
            <PhoneCallButton source="header_desktop" size="sm" />
            <WhatsAppButton source="header_desktop" size="sm" variant="outline" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white" />
            <Button variant="hero-outline" size="sm" onClick={scrollToNewsletter}>
              Get the emails
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            ref={menuToggleRef}
            className="2xl:hidden p-2 min-h-[44px] min-w-[44px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav id="mobile-navigation" className="2xl:hidden max-h-[calc(100dvh-4rem-1px)] md:max-h-[calc(100dvh-5rem-1px)] overflow-y-auto overscroll-contain py-4 border-t border-border animate-fade-in [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:flex [&_a]:items-center [&_button]:min-h-[44px]" aria-label="Mobile navigation">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="py-2">
                <p className="text-muted-foreground font-medium mb-2">Family Education Resources</p>
                <div className="flex flex-col gap-2 pl-4">
                  <Link to="/family-situation-assessment" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Family Situation Assessment</Link>
                  <Link to="/answers" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Family Addiction Answers</Link>
                  <Link to="/enabling-answer-center" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Enabling Answer Center</Link>
                  <Link to="/glossary" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Addiction Family Glossary</Link>
                  <Link to="/intervention-help" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Intervention Help</Link>
                  <Link to="/family-addiction-coaching" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Family Addiction Coaching</Link>
                  <Link to="/topic-hubs" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>Guided Topic Hubs</Link>
                  <Link to="/advertise/media-kit" className="text-primary hover:text-primary/80 transition-colors font-semibold" onClick={() => setIsMenuOpen(false)}>For Treatment Centers & Recovery Brands</Link>
                  <Link to="/boundaries-course" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Free Boundaries Course</Link>
                  <Link to="/helping-or-enabling" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Helping or Enabling? Tool</Link>
                  <Link to="/the-mirror" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>The Enabling Mirror (interactive)</Link>
                  <Link to="/professional-guidance-signs" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Signs You Need Professional Help</Link>
                  <Link to="/why-families-need-support" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Why Families Need Support</Link>
                  <Link to="/grounding-reminder" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>A Grounding Reminder</Link>
                  <Link to="/family-system-notes" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Family System Notes</Link>
                  <Link to="/family-support-guide" className="text-muted-foreground hover:text-foreground transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>Family Support Guide</Link>
                  <a
                    href={familySquaresHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors font-medium"
                    onClick={() => {
                      trackFamilySquaresClick();
                      setIsMenuOpen(false);
                    }}
                  >
                    Family Support Forum
                  </a>
                </div>
              </div>
              <PhoneCallButton source="header_mobile" size="default" className="mt-2 w-full" />
              <WhatsAppButton source="header_mobile" size="default" className="mt-2 w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white" variant="outline" />
              <Button variant="hero-outline" size="default" className="w-full" onClick={scrollToNewsletter}>
                Get the emails
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

const AnnouncementBar = () => (
  <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-primary-foreground text-center py-2 text-xs font-body tracking-wide">
    Now curating onboarding &amp; event kits —{" "}
    <a
      href="https://wa.me/918826264171?text=Hi%2C%20I%E2%80%99d%20like%20to%20explore%20a%20pilot%20batch."
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:text-gold transition-colors duration-300"
    >
      Start with a pilot batch →
    </a>
  </div>
);

export default AnnouncementBar;

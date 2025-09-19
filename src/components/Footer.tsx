const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} Wellness Companion. All rights
          reserved.
        </p>
        <div className="mt-2">
          <a
            href="https://www.dyad.sh/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:text-primary"
          >
            Made with Dyad
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
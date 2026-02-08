import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          Built with React & TypeScript
        </p>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Aakash Pathak
        </p>
      </div>
    </footer>
  );
}

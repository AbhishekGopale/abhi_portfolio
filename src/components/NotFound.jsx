import { ArrowLeft } from 'lucide-react';

export default function NotFound({ onGoHome }) {
  return (
    <section className="section notfound-section">
      <div className="container notfound-box">
        <span className="notfound-code">404</span>
        <h1>Page Not Found</h1>
        <p>
          The page you requested does not exist or may have moved. Use the button below to return to Abhishek Gopale&apos;s portfolio.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onGoHome('#top')}
        >
          <ArrowLeft size={17} />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </section>
  );
}

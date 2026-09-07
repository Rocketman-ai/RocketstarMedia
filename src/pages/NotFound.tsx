import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        {/* 404 Text */}
        <h1 className="text-9xl font-bold mb-4 bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-pink bg-clip-text text-transparent">
          404
        </h1>

        {/* Error Message */}
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 text-lg">
          Oops! The page you're looking for seems to have drifted into the void.
          Let's get you back on track.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
          >
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-neon-blue/50 text-neon-cyan font-semibold rounded-lg hover:bg-neon-blue/10 hover:border-neon-cyan transition-all duration-300"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </button>
        </div>

        {/* Decoration */}
        <div className="mt-16 grid-bg h-32 rounded-lg border border-neon-blue/20 flex items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Error Code: <span className="text-neon-cyan font-mono">404_NOT_FOUND</span>
          </p>
        </div>
      </div>
    </div>
  );
}

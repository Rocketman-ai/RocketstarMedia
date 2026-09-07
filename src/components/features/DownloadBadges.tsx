import { Apple, Smartphone } from "lucide-react";

interface DownloadBadgesProps {
  iosLink?: string;
  androidLink?: string;
}

export default function DownloadBadges({
  iosLink,
  androidLink,
}: DownloadBadgesProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {iosLink && (
        <a
          href={iosLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center space-x-3 px-6 py-3 bg-card border border-neon-blue/30 rounded-lg hover:border-neon-cyan/50 hover:shadow-lg hover:shadow-neon-blue/20 transition-all duration-300"
        >
          <Apple className="h-8 w-8 text-neon-blue group-hover:text-neon-cyan transition-colors" />
          <div className="text-left">
            <div className="text-xs text-muted-foreground">Download on the</div>
            <div className="text-sm font-semibold text-foreground">
              App Store
            </div>
          </div>
        </a>
      )}

      {androidLink && (
        <a
          href={androidLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center space-x-3 px-6 py-3 bg-card border border-neon-blue/30 rounded-lg hover:border-neon-cyan/50 hover:shadow-lg hover:shadow-neon-blue/20 transition-all duration-300"
        >
          <Smartphone className="h-8 w-8 text-neon-blue group-hover:text-neon-cyan transition-colors" />
          <div className="text-left">
            <div className="text-xs text-muted-foreground">Get it on</div>
            <div className="text-sm font-semibold text-foreground">
              Google Play
            </div>
          </div>
        </a>
      )}
    </div>
  );
}

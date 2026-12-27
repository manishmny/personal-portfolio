import { ArrowUp } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Manish · Built with ❤️✨ and coffee
        </span>
        <Tooltip>
          <TooltipTrigger asChild>
            <a href="#home" className="back-to-top" aria-label="Back to top">
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </TooltipTrigger>
          <TooltipContent>Back to top</TooltipContent>
        </Tooltip>
      </div>
    </footer>
  );
}

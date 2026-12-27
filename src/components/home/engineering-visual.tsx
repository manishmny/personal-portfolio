import {
  ArrowDown,
  Braces,
  Database,
  Layers3,
  LockKeyhole,
  Radio,
  Server,
} from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/shared/reveal";
const icons = [Layers3, Braces, Server, LockKeyhole, Radio];
export function EngineeringVisual() {
  return (
    <Reveal className="system-visual">
      <div className="system-visual-top">
        <span className="eyebrow">An engineering perspective</span>
        <Database size={18} aria-hidden="true" />
      </div>
      <ol
        className="system-layers"
        aria-label="Illustrative full-stack application layers"
      >
        {profile.layers.map((layer, index) => {
          const Icon = icons[index];
          return (
            <li key={layer.title}>
              <div className="system-layer-icon">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <strong>{layer.title}</strong>
                <p>{layer.detail}</p>
              </div>
              <span className="mono" aria-hidden="true">
                0{index + 1}
              </span>
              {index < profile.layers.length - 1 && (
                <ArrowDown
                  size={13}
                  className="system-connector"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="system-caption">
        Illustrative application layers, grounded in my project work.
      </p>
    </Reveal>
  );
}

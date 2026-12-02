import signal from "../assets/ios-signal.svg";
import wifi from "../assets/ios-wifi.svg";
import battery from "../assets/ios-battery.svg";
import type { Platform } from "../routes";

const Icon = ({ src, w, h }: { src: string; w: number; h: number }) => (
  <span className="sb-icon" style={{ width: w, height: h, WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` }} />
);

/** Decorative device chrome for the desktop showcase (a real device draws its own). iOS: time left, island, icons right. Android: time left, punch-hole, icons right. */
export function SystemBar({ platform }: { platform: Platform }) {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="sb-time">9:41</span>
      {platform === "ios" ? <i className="island" /> : <i className="punch" />}
      <span className="status-icons">
        <Icon src={signal} w={17} h={17} />
        <Icon src={wifi} w={17} h={17} />
        <Icon src={battery} w={24} h={17} />
      </span>
    </div>
  );
}

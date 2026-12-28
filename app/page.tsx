import { siteFontClassName } from "./siteFonts";
import PortifolioPage from "./portifolio/page";

export default function HomePage() {
  return (
    <div className={siteFontClassName}>
      <PortifolioPage />
    </div>
  );
}

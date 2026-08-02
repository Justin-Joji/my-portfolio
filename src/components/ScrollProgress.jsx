import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(scrolled || 0);
    }
    document.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => document.removeEventListener("scroll", updateProgress);
  }, []);

  return <div id="scroll-progress" style={{ width: `${progress}%` }} />;
}

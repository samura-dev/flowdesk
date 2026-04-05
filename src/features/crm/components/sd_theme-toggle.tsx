import { MoonStar, SunMedium } from 'lucide-react';
import { useTheme } from 'next-themes';
import { SdButton } from '@/components/ui/sd_button';

export function SdThemeToggle() {
  const { theme, setTheme } = useTheme();
  const sd_isDark = theme !== 'light';

  return (
    <SdButton
      variant="glass"
      size="icon"
      aria-label="Переключить тему"
      onClick={() => setTheme(sd_isDark ? 'light' : 'dark')}
    >
      {sd_isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
    </SdButton>
  );
}

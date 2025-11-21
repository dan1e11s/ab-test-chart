import { useEffect, useState } from 'react';
import { IconButton } from '../../../shared/ui';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDark]);

  return (
    <IconButton onClick={() => setIsDark(!isDark)} aria-label="Toggle theme">
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 12V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M4 8H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M14 10.5C12.8 11.5 11.2 12 9.5 12C5.9 12 3 9.1 3 5.5C3 3.8 3.5 2.2 4.5 1C2.5 2.3 1 4.5 1 7C1 11.4 4.6 15 9 15C11.5 15 13.7 13.5 15 11.5C14.7 11.2 14.3 10.8 14 10.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </IconButton>
  );
};

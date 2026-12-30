import React from 'react';
import { siteConfig } from '../config/siteConfig';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={siteConfig.appointment.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp (+91 7012795966)"
      title="Chat on WhatsApp (+91 7012795966)"
      className="group fixed right-4 bottom-4 z-40 inline-flex h-12 min-w-12 items-center justify-center rounded-full border border-white/15 bg-[#111111] px-3 text-white shadow-xl transition-all duration-300 hover:bg-[#146C43] sm:right-7 sm:bottom-7 sm:h-13 sm:min-w-13 sm:px-3.5 sm:hover:px-5"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 32 32"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-[#25D366] transition-colors group-hover:text-white sm:h-5.5 sm:w-5.5"
      >
        <path d="M16.04 2.67C8.67 2.67 2.67 8.66 2.67 16.03c0 2.36.62 4.66 1.79 6.69L2.56 29.5l6.94-1.82a13.3 13.3 0 0 0 6.54 1.71h.01c7.37 0 13.37-6 13.37-13.37 0-3.57-1.39-6.93-3.91-9.45a13.3 13.3 0 0 0-9.47-3.9Zm0 24.47h-.01a11.1 11.1 0 0 1-5.65-1.55l-.4-.24-4.12 1.08 1.1-4.01-.26-.41a11.08 11.08 0 0 1-1.7-5.91c0-6.13 4.99-11.12 11.13-11.12 2.97 0 5.76 1.16 7.86 3.26a11.04 11.04 0 0 1 3.25 7.86c0 6.14-4.99 11.04-11.2 11.04Zm6.1-8.33c-.33-.17-1.97-.97-2.28-1.08-.3-.11-.53-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.69-1.66a10.05 10.05 0 0 1-1.86-2.31c-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.56.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.2 3.22 1.36 3.45.17.22 2.36 3.6 5.71 5.05.8.34 1.42.55 1.91.7.8.26 1.53.22 2.11.13.64-.1 1.97-.81 2.25-1.59.28-.78.28-1.45.19-1.59-.08-.14-.3-.22-.64-.39Z" />
      </svg>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-mono-util text-[10px] uppercase transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-[120px] sm:inline-block">
        WHATSAPP
      </span>
    </a>
  );
};

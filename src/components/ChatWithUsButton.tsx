import { MessageCircleMore } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const CHAT_WITH_US_URL = 'https://ig.me/m/quip_health';

export function ChatWithUsButton() {
  return (
    <a
      href={CHAT_WITH_US_URL}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with us"
      className={cn(
        buttonVariants({ size: 'lg' }),
        'fixed right-4 bottom-4 z-50 h-12 rounded-full px-4 shadow-lg shadow-primary/20 sm:right-6 sm:bottom-6',
      )}
    >
      <MessageCircleMore className="h-4 w-4" />
      Chat with us
    </a>
  );
}
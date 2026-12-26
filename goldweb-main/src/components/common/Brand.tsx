import { Icon } from './Icon';

export function Brand() {
  return (
    <a
      href="#top"
      className="inline-flex min-h-11 shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-white"
    >
      <Icon name="mark" className="size-8 text-gold" />
      <span>
        <span className="text-gold">Kim Kim Thành</span>
      </span>
    </a>
  );
}
import { useCountdown } from '@/hooks/useCountdown';

export function CountdownTimer() {
  const { hours, minutes, seconds } = useCountdown(12 * 3600 + 33 * 60 + 54);

  return (
    <div
      role="timer"
      aria-label="Thời gian ưu đãi còn lại"
      className="flex items-center gap-1.5 font-medium tabular-nums"
    >
      {[hours, minutes, seconds].map((value, index) => (
        <span className="contents" key={index}>
          {index > 0 && <span>:</span>}
          <span className="rounded-md bg-gold px-2.5 py-2 text-ink sm:px-3 sm:text-lg">
            {String(value).padStart(2, '0')}
          </span>
        </span>
      ))}
    </div>
  );
}
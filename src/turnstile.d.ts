interface TurnstileOptions {
  sitekey: string;
  theme: 'dark' | 'light' | 'auto';
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
}
interface TurnstileApi {
  render(el: HTMLElement, opts: TurnstileOptions): string;
  reset(id?: string): void;
  remove(id: string): void;
}
interface Window { turnstile?: TurnstileApi }

import { safeLoginReturn } from "./sdk-return-path.js";
import { useEffect, useState, type ReactNode } from "react";

type Locale = "ru" | "en";
type Provider = "yourspace" | "external";
export interface ProviderLoginProps {
  product: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  navigation?: ReactNode;
  mainId?: string;
  loadProvider: (signal: AbortSignal) => Promise<Provider>;
  loginHref: string;
  errorCode?: string | null;
  fallbackError?: string;
  hint: string;
}

export { safeLoginReturn };

export function localLoginReturn(value: string | null): string | null {
  const target = safeLoginReturn(value);
  return target === "/" && value !== "/" ? null : target;
}

export function ProviderLoginPage({
  product,
  locale,
  onLocaleChange,
  navigation,
  mainId = "content",
  loadProvider,
  loginHref,
  errorCode,
  fallbackError,
  hint,
}: ProviderLoginProps) {
  const [attempt, retry] = useState(0);
  const [mode, setMode] = useState<Provider | "loading" | "unavailable">(
    "loading",
  );
  useEffect(() => {
    const controller = new AbortController();
    loadProvider(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setMode(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setMode("unavailable");
      });
    return () => controller.abort();
  }, [loadProvider, attempt]);
  const ru = locale === "ru",
    external = mode === "external";
  const errors: Record<string, string> = {
    identity_conflict: ru
      ? "Аккаунт уже связан с другой записью. Обратитесь к администратору."
      : "This account is linked to another profile. Contact your administrator.",
    unlinked: ru
      ? "Доступ этого аккаунта отключён. Обратитесь к администратору."
      : "Access for this account is disabled. Contact your administrator.",
    invalid: ru
      ? "Время входа истекло. Попробуйте ещё раз."
      : "Your sign-in attempt expired. Try again.",
    unavailable: ru
      ? "Сервис входа временно недоступен. Попробуйте позже."
      : "Your identity provider is unavailable. Try again later.",
    mfa_required: ru
      ? "Для входа администратора подтвердите второй фактор у провайдера."
      : "Administrator sign-in requires a second factor from your identity provider.",
  };
  const error =
    errorCode &&
    (Object.hasOwn(errors, errorCode)
      ? errors[errorCode]
      : fallbackError ||
        (ru
          ? "Не удалось войти. Попробуйте ещё раз."
          : "Sign-in failed. Try again."));
  return (
    <>
      {navigation}
      <main className="yws-provider-login" id={mainId}>
        <div className="yws-login-language">
          <select
            id="yws-login-language"
            aria-label={ru ? "Язык" : "Language"}
            value={locale}
            onChange={(e) => onLocaleChange(e.target.value as Locale)}
          >
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
        <section className="yws-login-card" aria-labelledby="yws-login-heading">
          <h1 id="yws-login-heading">
            {ru ? "Вход в" : "Sign in to"} {product}
          </h1>
          {mode === "unavailable" ? (
            <>
              <div className="yws-login-notice" role="alert">
                <strong>
                  {ru
                    ? "Вход временно недоступен"
                    : "Sign-in is temporarily unavailable"}
                </strong>
                <p>
                  {ru
                    ? "Не удалось получить настройки входа. Попробуйте ещё раз или обратитесь к администратору."
                    : "Could not load sign-in settings. Try again or contact your administrator."}
                </p>
              </div>
              <button
                type="button"
                className="yws-login-action"
                onClick={() => {
                  setMode("loading");
                  retry((n) => n + 1);
                }}
              >
                {ru ? "Повторить" : "Try again"}
              </button>
            </>
          ) : (
            <>
              <p>
                {ru
                  ? (external
                      ? "Используйте аккаунт вашей организации"
                      : "Используйте единый аккаунт YourSpace") +
                    " для входа в " +
                    product +
                    "."
                  : "Use your " +
                    (external ? "organization" : "YourSpace") +
                    " account to sign in to " +
                    product +
                    "."}
              </p>
              {error && (
                <div className="yws-login-notice" role="alert">
                  {error}
                </div>
              )}
              <a className="yws-login-action" href={loginHref}>
                {external
                  ? ru
                    ? "Войти через организацию"
                    : "Sign in with your organization"
                  : ru
                    ? "Войти через YourSpace"
                    : "Sign in with YourSpace"}
              </a>
              <small>{hint}</small>
              {mode === "loading" && (
                <small role="status">
                  {ru
                    ? "Загружаем настройки входа…"
                    : "Loading sign-in settings…"}
                </small>
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}

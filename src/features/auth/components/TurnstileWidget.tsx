import { useEffect, useRef, useState } from "react";

type TurnstileRenderOptions = {
  sitekey: string;
  action: string;
  theme: "auto";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type TurnstileWidgetProps = {
  onToken: (token: string) => void;
  onExpire: () => void;
};

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<TurnstileApi> | undefined;

function loadTurnstileScript(): Promise<TurnstileApi> {
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (!scriptPromise) {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;

    scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
      script.addEventListener(
        "load",
        () => {
          if (window.turnstile) {
            resolve(window.turnstile);
          } else {
            reject(new Error("Turnstile API did not initialize."));
          }
        },
        { once: true },
      );
      script.addEventListener(
        "error",
        () => reject(new Error("Turnstile script failed to load.")),
        { once: true },
      );
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      script.remove();
      scriptPromise = undefined;
      throw error;
    });
  }

  return scriptPromise;
}

export function TurnstileWidget({ onToken, onExpire }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [retryKey, setRetryKey] = useState(0);
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
  const [widgetError, setWidgetError] = useState(() =>
    siteKey
      ? ""
      : "Falta configurar VITE_TURNSTILE_SITE_KEY para habilitar la verificación.",
  );

  useEffect(() => {
    let disposed = false;
    let widgetId: string | undefined;
    const container = containerRef.current;

    if (!siteKey) {
      return;
    }

    void loadTurnstileScript()
      .then((turnstile) => {
        if (disposed || !container) return;

        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          action: "login",
          theme: "auto",
          callback: (token) => {
            setWidgetError("");
            // console.log("Turnstile token:", token);
            onToken(token);
          },
          "expired-callback": () => {
            onExpire();
          },
          "error-callback": () => {
            onExpire();
            setWidgetError(
              "No se pudo completar la verificación. Intenta cargarla de nuevo.",
            );
          },
        });
      })
      .catch(() => {
        if (disposed) return;
        onExpire();
        setWidgetError(
          "No se pudo cargar la verificación de seguridad. Revisa tu conexión e inténtalo de nuevo.",
        );
      });

    return () => {
      disposed = true;
      if (widgetId) {
        window.turnstile?.remove(widgetId);
      }
    };
  }, [onExpire, onToken, retryKey, siteKey]);

  return (
    <div className="space-y-2">
      <div ref={containerRef} />
      {widgetError && (
        <div className="space-y-2 text-left">
          <p role="alert" className="text-sm text-danger">
            {widgetError}
          </p>
          {siteKey && (
            <button
              type="button"
              onClick={() => {
                setWidgetError("");
                setRetryKey((current) => current + 1);
              }}
              className="text-sm font-bold text-primary underline-offset-4 hover:underline"
            >
              Intentar de nuevo
            </button>
          )}
        </div>
      )}
    </div>
  );
}

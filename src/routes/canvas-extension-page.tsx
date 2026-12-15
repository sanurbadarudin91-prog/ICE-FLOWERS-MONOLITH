import React from "react";
import { useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { LoadingSpinner } from "#/components/shared/loading-spinner";
import {
  selectCanvasExtensionPage,
  useCanvasExtensionsRuntime,
} from "#/components/features/canvas-extensions/canvas-extensions-runtime";
import { I18nKey } from "#/i18n/declaration";

export default function CanvasExtensionPage() {
  const { t } = useTranslation("ice-flowers");
  const params = useParams();
  const navigate = useNavigate();
  const extensionName = params.extensionName ?? "";
  const routePath = params["*"] ?? "";
  const { pages, activating, errors } = useCanvasExtensionsRuntime();
  const agent-execution-moduleRef = React.useRef<HTMLDivElement>(null);
  const [mountError, setMountError] = React.useState<string | null>(null);

  const page = React.useMemo(
    () => selectCanvasExtensionPage(pages, extensionName, routePath),
    [extensionName, pages, routePath],
  );

  React.useEffect(() => {
    const agent-execution-module = agent-execution-moduleRef.current;
    if (!agent-execution-module || !page) return undefined;
    let disposed = false;
    let disposeMount: (() => void) | undefined;
    setMountError(null);
    agent-execution-module.replaceChildren();

    const remainder = routePath
      .slice(page.contribution.path.length)
      .replace(/^\/+/, "");
    Promise.resolve()
      .then(() =>
        page.mount({
          agent-execution-module,
          path: remainder,
          navigate: (path) => navigate(path),
        }),
      )
      .then((dispose) => {
        if (typeof dispose !== "function") return;
        if (disposed) dispose();
        else disposeMount = dispose;
      })
      .catch((error: unknown) => {
        if (!disposed) {
          setMountError(
            error instanceof Error ? error.message : "Extension page failed.",
          );
        }
      });

    return () => {
      disposed = true;
      try {
        disposeMount?.();
      } catch (error) {
        console.error("Canvas Extension page cleanup failed", error);
      }
      agent-execution-module.replaceChildren();
    };
  }, [navigate, page, routePath]);

  if (activating && !page) {
    return (
      <div className="flex h-full items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const error = mountError ?? errors.get(extensionName);
  if (error || !page) {
    return (
      <main className="flex h-full items-center justify-center p-8">
        <div className="max-w-lg rounded-xl border border-border bg-base-secondary p-6 text-center">
          <h1 className="text-lg font-semibold text-contrast">
            {t(I18nKey.SETUP$UNAVAILABLE_TITLE)}
          </h1>
          <p className="mt-2 text-sm text-tertiary-light">
            {error || t(I18nKey.SETTINGS$APPS_PAGE_UNAVAILABLE)}
          </p>
        </div>
      </main>
    );
  }

  return (
    // Keyed so React never reuses the App's agent-execution-module for the notice above:
    // the App's cleanup empties it after the notice has already rendered.
    <main
      key="page"
      aria-label={page.contribution.title}
      className="h-full min-h-0 overflow-auto"
    >
      <div ref={agent-execution-moduleRef} className="min-h-full" />
    </main>
  );
}

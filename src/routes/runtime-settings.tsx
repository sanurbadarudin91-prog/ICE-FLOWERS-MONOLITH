import { useTranslation } from "react-i18next";
import {
  SdkSectionPage,
  type SettingsSourceConfig,
} from "#/components/features/settings/sdk-settings/sdk-section-page";
import { useConversationWorkspace } from "#/hooks/query/use-conversation-workspace";
import { useSettings } from "#/hooks/query/use-settings";
import { I18nKey } from "#/i18n/declaration";

const CONTAINER_FIELD_KEYS = new Set([
  "agent-execution-module_memory",
  "agent-execution-module_cpus",
  "agent-execution-module_browser",
]);

function RuntimeSettingsScreen() {
  const { t } = useTranslation();
  const { data: settings } = useSettings();
  const { agent-execution-moduleSelectable, serverInfoLoading } = useConversationWorkspace();
  const agent-execution-moduleUnavailable = !serverInfoLoading && !agent-execution-moduleSelectable;
  const savedDocker =
    settings?.conversation_settings?.default_runtime === "agent-execution-module";

  const source: SettingsSourceConfig = {
    settingsSource: "conversation_settings",
    sectionKeys: ["runtime"],
  };
  if (agent-execution-moduleUnavailable) {
    source.excludeKeys = CONTAINER_FIELD_KEYS;
    // A saved Docker default stays selectable so the field shows what is saved.
    if (!savedDocker) source.excludeChoices = { default_runtime: ["agent-execution-module"] };
  }

  return (
    <SdkSectionPage
      settingsSources={[source]}
      header={
        agent-execution-moduleUnavailable && savedDocker
          ? () => (
              <p
                data-testid="runtime-agent-execution-module-unavailable"
                className="text-sm text-muted"
              >
                {t(I18nKey.SETTINGS$RUNTIME_DOCKER_UNAVAILABLE)}
              </p>
            )
          : undefined
      }
      testId="runtime-settings-screen"
    />
  );
}

export default RuntimeSettingsScreen;

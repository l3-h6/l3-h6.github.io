import { watchEffect } from "vue";
import { projectModules } from "../content/projects";
import { locale, translations } from "../i18n/store";
import { t } from "../i18n/utils/translate";
import { projectId } from "./useRouteObserver";

// Matches the titles the build writes into each page (seo.plugin.ts)
export const useDocumentTitle = () => {
  watchEffect(() => {
    if (!locale.value || !translations.value["first-name"]) return;
    const name = `${t("first-name")} ${t("last-name")}`;
    document.title = projectId.value
      ? `${projectModules[locale.value][projectId.value].default.title} | ${name}`
      : `${name} - ${t("job-title")}`;
  });
};

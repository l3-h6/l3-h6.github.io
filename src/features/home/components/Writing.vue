<script setup lang="ts">
import { writing } from "../../../content/writing";
import { locale } from "../../../i18n/store";
import { t } from "../../../i18n/utils/translate";
import PreviewCard from "../../projects/components/PreviewCard.vue";
import Link from "../../../components/Link.vue";
import Button from "../../../components/Button.vue";
import CardSection from "./CardSection.vue";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString(locale.value ?? "en", { month: "short", year: "numeric", timeZone: "UTC" });
</script>

<template>
  <CardSection :title="t('writing')" :banner="t('articles')" position="end">
    <article v-for="item in writing" :key="item.url" class="writing-item">
      <PreviewCard
        :preview="{
          title: item.title,
          thumbnail: item.thumbnail,
          description: `${t(item.type)} · ${formatDate(item.date)}`,
        }"
        :href="item.url"
      />
      <Link
        v-if="item.mediumUrl"
        external
        :href="item.mediumUrl"
        :aria-label="`${t('read-on-medium')}: ${item.title}`"
        class="writing-medium"
        data-cursor="arrow-external"
      >
        <Button renderAs="div" variant="border" size="sm" class="children-unclickable" data-hoversound="hover">{{
          t("read-on-medium")
        }}</Button>
      </Link>
    </article>
  </CardSection>
</template>

<style scoped lang="scss">
.writing {
  &-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
  }

  &-medium {
    width: fit-content;
  }
}
</style>

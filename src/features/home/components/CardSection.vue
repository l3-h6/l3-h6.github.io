<script setup lang="ts">
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";

// position: first or last of the stacked card sections, which decides the rounded edge it draws
const props = defineProps<{
  title: string;
  banner: string;
  position: "start" | "end";
}>();
</script>

<template>
  <div :class="['card-section', `card-section-${props.position}`]">
    <NotchSection :class="`card-section-notch-${props.position}`" />
    <div class="grid">
      <div class="card-section-title">
        <Banner class="card-section-title-banner" :copy="props.banner" size="sm" animated />
        <h2 class="card-section-title-copy">{{ props.title }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="card-section-cards">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.card-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  gap: var(--space-xl);
  padding-left: var(--space-outer);
  padding-right: var(--space-outer);
  background-color: var(--color-slate-400);
  padding-top: 96px;

  @include mixins.mq("md") {
    padding-top: 144px;
    gap: var(--space-xxl);
  }

  @include mixins.mq("lg") {
    gap: var(--space-xxxl);
  }

  &-start {
    min-height: calc(var(--lvh) * 100 + var(--radius-xxl));
  }

  &-end {
    padding-bottom: 96px;

    @include mixins.mq("md") {
      padding-bottom: 144px;
    }
  }

  &-title {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }

    &-copy {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-slate-400);
      --icon-color: var(--color-slate-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-slate-600);
      --icon-color: var(--color-slate-600);
    }
  }

  &-cards {
    max-width: 100%;
    flex: 1;
    grid-column: 1 / span 12;
    display: grid;
    gap: var(--space-lg);
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

    @include mixins.mq("md") {
      grid-column: 1 / span 12;
    }

    @include mixins.mq("lg") {
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      grid-column: 3 / span 8;
    }

    @include mixins.mq("xl") {
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    }
  }
}
</style>

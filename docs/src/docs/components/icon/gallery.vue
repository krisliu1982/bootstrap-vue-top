<template>
  <div class="d-flex flex-wrap gap-2">
    <div v-for="item in icons" :key="item.name" class="bv-icon-tile border rounded text-center p-3" style="width: 7.25rem">
      <component :is="item.icon" class="fs-2 d-block mx-auto mb-2" aria-hidden="true" />
      <span class="small font-monospace text-body-secondary">{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup>
import { markRaw } from 'vue';
import IconAlarm from '~icons/bi/alarm';
import IconArrowRepeat from '~icons/bi/arrow-repeat';
import IconAward from '~icons/bi/award';
import IconBookmarkStar from '~icons/bi/bookmark-star';
import IconEnvelope from '~icons/bi/envelope';
import IconGear from '~icons/bi/gear';
import IconHeart from '~icons/bi/heart';
import IconHouseDoor from '~icons/bi/house-door';
import IconPerson from '~icons/bi/person';
import IconSearch from '~icons/bi/search';
import IconShieldCheck from '~icons/bi/shield-check';
import IconSun from '~icons/bi/sun';

const icons = [
  { name: 'house-door', icon: markRaw(IconHouseDoor) },
  { name: 'search', icon: markRaw(IconSearch) },
  { name: 'person', icon: markRaw(IconPerson) },
  { name: 'gear', icon: markRaw(IconGear) },
  { name: 'heart', icon: markRaw(IconHeart) },
  { name: 'bookmark-star', icon: markRaw(IconBookmarkStar) },
  { name: 'envelope', icon: markRaw(IconEnvelope) },
  { name: 'award', icon: markRaw(IconAward) },
  { name: 'alarm', icon: markRaw(IconAlarm) },
  { name: 'shield-check', icon: markRaw(IconShieldCheck) },
  { name: 'sun', icon: markRaw(IconSun) },
  { name: 'arrow-repeat', icon: markRaw(IconArrowRepeat) }
];
</script>

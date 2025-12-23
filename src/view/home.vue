<template>
  <div class='box'>
    hello word
    {{ data }}
  </div>
</template>

<script lang='ts' setup>
import { getDictList, type DictItem } from '@/http/api/dict';

const data = ref<DictItem[]>([])
onMounted(async () => {
  data.value = (await getDictList({ isSelectItem: false }))
})
</script>

<style lang="scss" scoped></style>
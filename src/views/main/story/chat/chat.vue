<template>
  <div class="chat">
    <yy-editor v-model:value="htmlString" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import YyEditor from '@/base-ui/editor'

export default defineComponent({
  name: 'chat',
  components: {
    YyEditor
  },
  setup() {
    const htmlString = ref<string>('coderwhy')
    return {
      htmlString
    }
  }
})
</script>

<style scoped></style>

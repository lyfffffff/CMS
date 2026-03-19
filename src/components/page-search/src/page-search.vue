<template>
  <yy-form v-model="formData" v-bind="searchFormConfig">
    <template #footer>
      <div class="btns">
        <el-button size="medium" icon="Refresh" @click="handleResetClick">
          重置</el-button
        >
        <el-button
          type="primary"
          size="medium"
          icon="Search"
          @click="handleQueryClick"
        >
          查询</el-button
        >
      </div>
    </template>
  </yy-form>
</template>

<script lang="ts">
import { defineComponent, PropType, ref } from 'vue'
import YyForm, { IForm } from '@/base-ui/form'
export default defineComponent({
  components: { YyForm },
  props: {
    searchFormConfig: {
      type: Object as PropType<IForm>,
      required: true
    }
  },
  setup(props, { emit }) {
    // 双向绑定的属性应该是由配置文件的field来决定
    // 1.优化一: formData中的属性应该动态来决定
    const formItems = props.searchFormConfig?.formItems ?? []
    const formOriginData: any = {}
    for (const item of formItems) {
      formOriginData[item.field] = ''
    }
    const formData = ref(formOriginData)

    // 2.优化二: 当用户点击重置
    const handleResetClick = () => {
      for (const key in formOriginData) {
        formData.value[`${key}`] = formOriginData[key]
      }
      emit('resetBtnClick')
    }

    const handleQueryClick = () => {
      emit('queryBtnClick', formData.value)
    }

    return { formData, handleResetClick, handleQueryClick }
  }
})
</script>

<style scoped lang="less">
.title {
  padding-left: 30px;
  text-align: left;
}

.btns {
  text-align: right;
  padding: 0 50px 20px 0;
}
</style>

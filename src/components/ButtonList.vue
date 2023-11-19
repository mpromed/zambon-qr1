<template>
    <div class="long-button-list">
        <LongButton
            v-for="item,index in buttonList"
            :key="index"
            :buttonData = item
        />
    </div>
</template>

<script>
import LongButton from "@/components/LongButton.vue"

export default {
    name: 'ButtonList',
    components: {
        LongButton
    },
    props: {
        buttonList: []
    }
}
</script>

<style>
  .long-button-list{
    width: 100%;
    max-width: 640px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 100px;
  }
</style>
<template>
    <div
    v-html = "contentText"
    class="info-text"
    :class="{'first-text': InternalID === 1,
            }"
    >            
    </div>
</template>
  
<script>
// import mapGetters from 'vuex'
export default {
    name: 'InfoText',
    props: {
        contentText: String,
        InternalID: Number
    },
    // computed: {
    //     ...mapGetters([
    //         'actualView',
    //     ])
    // }    
}
</script>
  
<style>

</style>
  
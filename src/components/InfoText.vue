<template>
    <div
    v-html = "contentText"
    class="info-text"
    :class="{'first-text': InternalID === 1,
            'fifth-text': InternalID === 5,
            'twelve-text': InternalID === 12,
            'image-text': InternalID === 11 || InternalID === 10,
            'med-text': InternalID === 19,
            'resumes-text': InternalID > 24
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
  
<template>
    <div
    v-html = "contentText"
    class="info-text"
    :class="{'center-text': centerText,
            'border-text': isWrapperBorder,
            'underImage-text': isUnderImage}"
    >            
    </div>
</template>
  
<script>
// import mapGetters from 'vuex'
export default {
    name: 'InfoText',
    props: {
        contentText: String,
        InternalID: Number,
        centerText: Boolean,
        isWrapperBorder: Boolean,
        isUnderImage: Boolean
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
  
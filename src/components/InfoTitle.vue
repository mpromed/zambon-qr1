<template>
    <div
    v-html = "contentTitle"
    class="info-title"   
    :class="{'info-title-nineteen': actualView.InternalID === 19}" 
    >            
    </div>
</template>
  
<script>
import { mapGetters } from 'vuex'
export default {
    name: 'InfoTitle',
    props: {
        contentTitle: String        
    },
    computed: {
      ...mapGetters([
          "actualView",
      ])
   
    },
}
</script>
  
<style>
    
</style>
  
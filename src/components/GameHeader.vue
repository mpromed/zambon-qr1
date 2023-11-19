<template>
    <div v-if="actualView.InternalID < 23">
        <!-- <div class="top-stripe"></div> -->
        <!-- <StepIndicator
        
        /> -->
        <GameTitle
        :titleText = titleText
        :titleColor="actualView.titleColor"
        />
    </div>
</template>

<script>
import { mapGetters } from 'vuex'
// import StepIndicator from '@/components/StepIndicator.vue'
import GameTitle from '@/components/GameTitle.vue'

export default {
    name: 'GameHeader',
    components:{
        // StepIndicator,
        GameTitle
    },
    computed: {
        ...mapGetters([
            'stepNumber',
            'actualView'
        ]), 
        titleText(){
            return this.actualView.title
        }
    }
}
</script>

<style>
    
</style>
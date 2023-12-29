<template>
    <main :class="{'game-main': true,}" :style="{'height': windowHeight+'px'}">
    <div class="main-wrapper">
        <div
            :style="borderStyle"
            :class="{'game-view-resume': actualView.InternalID > 22}"
            class="game-view"
         >
  
        <GameHeader
        
        />

        <InfoContent
        v-if="actualView.type === 'info'"
        />

        <GameSections
        v-if="actualView.type === 'sections'"
        />

        <AnswersButtons
        v-if="actualView.type === 'answersButtons'"
        />

        <ManyAnswersButtons
        v-if="actualView.type === 'manyAnswersButtons'"
        />

        <AnswersCheckboxes
        v-if="actualView.type === 'answersCheckboxes'"
        />

        <GameFooter 
        />

      </div>      
    </div>
  </main>
    
</template>
  
<script>
import localTestData from '@/data/presentation-3.json'
import { mapGetters, mapActions } from 'vuex'
import InfoContent from '@/components/InfoContent.vue'
import GameSections from '@/components/GameSections.vue'
import AnswersButtons from '@/components/AnswersButtons.vue'
import ManyAnswersButtons from '@/components/ManyAnswersButtons.vue'
import AnswersCheckboxes from '@/components/AnswersCheckboxes.vue'
import GameHeader from '@/components/GameHeader.vue'
import GameFooter from '@/components/GameFooter.vue'
  
export default {
    name: 'GameMain',
    components: {
        InfoContent,
        GameSections,
        AnswersButtons,
        ManyAnswersButtons,
        AnswersCheckboxes,
        GameHeader,
        GameFooter
    },
    computed: {
        ...mapGetters([
            'gameData',
            'stepNumber',
            'actualView',
            'windowHeight'
        ]),
        borderStyle(){
            if (this.actualView.borderStyle) {
                return this.actualView.borderStyle
            }
            else{
                return ""
            }
        }

        // showParams() {
        //     return this.$route.params
        // }        
    },
    methods: {
        ...mapActions([
            'GET_DATA_FROM_API',
            'GET_DATA_FROM_LOCAL',
            'setWindowHeight'
        ]),
        onResize() {
            this.setWindowHeight(window.innerHeight)
        }
    },
    created(){
        // console.log(this.showParams.idTest)
        // this.GET_DATA_FROM_API(35)
        this.GET_DATA_FROM_LOCAL(localTestData)
    },
    mounted() {
        this.$nextTick(() => {
            window.addEventListener('resize', this.onResize);
        })
    },
    beforeUnmount() { 
        window.removeEventListener('resize', this.onResize);
    },

}
</script>

<style>
</style>
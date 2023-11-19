<template>
    <div class="game-footer">      
        <!-- <PercentText
            v-if="actualView.showPercentText"        
        /> -->

        <InfoNotification
        v-if="actualView.acceptCheckbox"
        />

        <!-- <div class="empty-space-footer"></div> -->

        <ButtonList
            v-if="actualView.buttonList"
            :buttonList="actualView.buttonList"
        />

        <FooterButtons

        />

    </div>
</template>
  
<script>
import { mapGetters } from 'vuex'
// import PercentText from "@/components/game/PercentText.vue"
import ButtonList from "@/components/ButtonList.vue"
import FooterButtons from "@/components/FooterButtons.vue"
import InfoNotification from "@/components/InfoNotification.vue"

export default {
    name: 'GameFooter',
    components: {
        // PercentText,
        ButtonList,
        FooterButtons,
        InfoNotification
    },
    // props: {
    //     footerData: {}
    // },
    computed: {
        ...mapGetters([
            "actualView"
        ])
    }
}
</script>
  
<style>
    
</style>
<template>
  
  <div class="content-overflow"
  
  >
  <!-- style="max-height: calc(100vh - 350px);" -->
  <div :class="{'content-wrapper-border': actualView.GeneralBorder,
                'content-nineteen-border': actualView.GeneralBorder && actualView.InternalID === 19,
                'content-border-small': actualView.GeneralBorder && (actualView.InternalID === 10 || actualView.InternalID === 12) }" v-if="actualView.GeneralBorder"></div>
  <div class="content-wrapper"
    :class="{'content-wrapper-fifth': actualView.InternalID === 5,
            'content-wrapper-second': actualView.InternalID === 2,
            'content-wrapper-mid': actualView.InternalID === 3 || actualView.InternalID === 4 || actualView.InternalID === 9 || actualView.InternalID === 17 || actualView.InternalID === 18 }"
 
  >
  
    <div class="content-body"
    :class="{'content-body-border': !item.contentTitle && !item.contentImage && actualView.InternalID != 1 && 
                                    !actualView.GeneralBorder, 
            'content-first-border': !item.contentTitle && !item.contentImage && actualView.InternalID === 1,
            'content-body-image': item.contentImage && actualView.InternalID != 1,
            
            'content-body-qr': item.contentQR,
            'content-first-body': actualView.InternalID === 1 && !item.contentImage,
            'content-first-image': item.contentImage && actualView.InternalID === 1,
            'content-fifth-subtitle': item.contentText === '<p><b>Риноскопия:</b></p>',
            
            'content-title': item.contentTitle}"
        v-for="(item,index) in actualView.bodyContent"
        :key="index"
    >
        <div :class="{'resume-border-diagnosis': item.contentTitle === 'Диагноз',
                      'resume-border-medication': item.contentTitle === 'Лечение',
                      'resume-border-results': item.contentTitle === 'Результаты'}">

        </div>


        <InfoTitle
          v-if="item.contentTitle"
          :contentTitle="item.contentTitle"
        >            
        </InfoTitle>

        <InfoText
          v-if="item.contentText"
          :contentText="item.contentText"
          :InternalID="actualView.InternalID"
        >            
        </InfoText>
        
        <InfoImageText
          v-if="item.contentImageText"
          :image="item.contentImageText.image"
          :text="item.contentImageText.text"
        >
        </InfoImageText>


        <InfoQR
          v-if="item.contentQR"
          :contentQR="item.contentQR"
        >            
        </InfoQR>
        
        <ChartQR
          v-if="item.contentChart"
        >            
        </ChartQR>        

        <InfoImage
          v-if="item.contentImage"
          :contentImage="item.contentImage"
        >
        </InfoImage>

        <InfoPercent
          v-if="item.contentPercent"
        >
        </InfoPercent>
        
    </div>

    <!-- <AcceptCheckbox
      v-if="actualView.acceptCheckbox"  
      :isAccept=isAccept
      @changeAccept = changeAccept
    /> -->

  <!-- </div> -->

  </div>
  
    <UserFeedback
        v-if="actualView.feedback"
      />

  </div>
  </template>
  
 <script>
import { mapActions } from 'vuex'
import { mapGetters } from 'vuex'
import InfoTitle from '@/components/InfoTitle.vue'
import InfoText from '@/components/InfoText.vue'
import InfoQR from '@/components/InfoQR.vue'
import ChartQR from '@/components/ChartQR.vue'
import InfoImage from '@/components/InfoImage.vue'
import UserFeedback from '@/components/UserFeedback.vue'
import InfoPercent from "@/components/InfoPercent.vue"
import InfoImageText from '@/components/InfoImageText.vue'

export default {
    name: "InfoContent",
    data() {
      return {
        isAccept: false,
        questionsObject: {
        question: "Как дела?",
        answers: [
          {
            id: 1,
            name: "Норм",
          },
          {
            id: 2,
            name: "Не норм",
          },
        ],
        type: 1,
      },

      }
    },
    components: {
        InfoTitle,
        InfoText,
        InfoImage,
        UserFeedback,
        InfoPercent,
        InfoQR,
        ChartQR,
        InfoImageText
    },
    computed: {
      ...mapGetters([
          "gameData",
          "stepNumber",
          "actualView",
          "actualProperty"
      ])
      // classBodyContent(){
      //   if (this.actualView.acceptCheckbox) {
      //     return "px-28 py-6 border-b border-slate-700 flex flex-col"
      //   }
      //   else {
      //     return "px-12 py-6 flex-col flex items-center overflow-y-auto"
      //   }
      // }        
    },
    methods: {
      ...mapActions([
          "setAcceptCheckbox"
      ]),

      changeAccept() {
        this.isAccept = !this.isAccept
        this.setAcceptCheckbox(this.isAccept)
      },

    }

}
</script>

<style>

</style>
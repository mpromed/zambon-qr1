<template>
  
<div class="content-overflow"
  
  >
  <!-- style="max-height: calc(100vh - 350px);" -->
  <div class="icon-title-wrapper"
  :class="{ 'icon-title-resume': actualView.InternalID === 1 || actualView.isResume,
            'icon-title-border': isWrapperBorder,
            'icon-title-eight': actualView.InternalID === 99999,
            }">
    <InfoImage
          v-if="actualView.bodyContent.find(item => item.contentImage && item.contentImage.some(img => img.isIcon))" 
          :contentImage="actualView.bodyContent.find(item => item.contentImage && item.contentImage.some(img => img.isIcon)).contentImage"
          :onGeneralBorder="true"
        />
    <InfoTitle
        v-if="actualView.bodyContent.find(item => item.contentTitle)"
        :contentTitle="actualView.bodyContent.find(item => item.contentTitle).contentTitle"
        class="upper-title"
        :class="{ 'upper-title-bordered': isWrapperBorder}"
      />   
  </div>
  <div class="content-wrapper-border" v-if="isWrapperBorder
                                          "></div>
  <div class="content-wrapper">
  
    <div class="content-body"
    :class="{'content-no-border': isWrapperBorder,
            'content-body-border': !item.contentTitle && !item.contentImage && actualView.InternalID != 1 && !actualView.isResume && !actualView.GeneralBorder, 
            'content-first-border': !item.contentTitle && !item.contentImage && actualView.InternalID === 1,
            'content-resume-border': !item.contentTitle && !item.contentImage && actualView.isResume,
            'content-body-image': item.contentImage && !item.contentImage.some(img => img.isIcon) && actualView.InternalID != 1 && !actualView.isResume,
            
            'content-body-qr': item.contentQR,
            
            'content-title': item.contentTitle}"
        v-for="(item,index) in actualView.bodyContent"
        :key="index"
    >
        <div>

        </div>

        <InfoText
          v-if="item.contentText"
          :contentText="item.contentText"
          :InternalID="actualView.InternalID"
          :centerText="actualView.InternalID === 1 || actualView.isResume"
          :isWrapperBorder="isWrapperBorder"
          :isUnderImage="isUnderImage(index)"
          @update-lines="updateTotalLines"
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
          v-if="item.contentImage &&  !item.contentImage.some(img => img.isIcon)"
          :contentImage="item.contentImage"
          :onGeneralBorder="false"
          :centerImage="actualView.InternalID === 1 || actualView.isResume"
          :totalLines="totalLines"
          :internalId="actualView.InternalID"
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
      totalLines: 0,
      linesPerComponent: {}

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
      ]),
      isWrapperBorder() {
        return !this.actualView.isResume &&
              this.actualView.bodyContent &&
              (this.actualView.bodyContent.some(item => item.contentImageText) ||
              (this.actualView.bodyContent.some(item => item.contentImage && item.contentImage.some(img => !img.isIcon)) &&
              this.actualView.bodyContent.some(item => item.contentImage && item.contentImage.some(img => img.isIcon)) &&
              this.actualView.bodyContent.some(item => item.contentText)));
      },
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

      updateTotalLines(internalID, lines) {
        this.linesPerComponent = {
          ...this.linesPerComponent,
          [internalID]: lines
        };
        this.totalLines = Object.values(this.linesPerComponent).reduce((sum, lines) => sum + lines, 0);
        console.log("totalLines: " + this.totalLines)
      },

      changeAccept() {
        this.isAccept = !this.isAccept
        this.setAcceptCheckbox(this.isAccept)
      },

      isUnderImage(index) {
        // Ищем индекс предыдущего элемента с contentImage
        for (let i = index - 1; i >= 0; i--) {
          if (this.actualView.bodyContent[i].contentImage && !this.actualView.bodyContent[i].contentImage.some(img => img.isIcon)) {
            return true;
          }
        }
        return false;
      },

    }

}
</script>

<style>
.content-wrapper-border{
    position: absolute;
    border: #0099A1 5px solid;
    border-radius: 20px;
    width: 85vw;
    height: 84vh;
    margin-bottom: -17vh;
    background: white;
    z-index: 0;
}
.content-body{
    z-index: 1;
    max-width: 85vw;
    min-width: 200px;
    height: 100%;
    margin-right: 6vw;
    margin-left: 6vw;
    width: 100%;
    display: flex;
    justify-content: center;
}
.content-body-border{
    border: #0099A1 5px solid;
    background: white;
    border-radius: 20px;
    min-width: 85vw;
    /* padding: 75px 120px 60px 120px; */
}
.content-no-border{
  border: none !important;
  background: none !important;
  min-height: 0 !important;
}

.upper-title{
  padding-top: 5vh !important;
  margin-left: 3vw !important;
  /* margin-top: -2.5vh; */
  /* padding-bottom: 8vh; */
}

/* .upper-title-bordered{
  padding-top: 5vh !important;
  margin-left: 3vh !important;
} */
</style>
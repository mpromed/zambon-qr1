<template>
    <div class="progress-wrapper">

        <!-- <div class="progress-image-column">
            <div class="progress-image">
                <img
                    v-if="rightAnswer && showRightAnswers"
                    :src='getImage()' alt="image">
            </div>
        </div> -->

        <div class="progress-text-bar">
            <div class="progress-text" v-html="formattedProgressText"></div>

            <div class="progress" :class="{'progress-wrong': showRightAnswers != undefined && showRightAnswers == true && rightAnswer == false}">
                <div class="progress-bar" :class="{'progress-bar-wrong': showRightAnswers != undefined && showRightAnswers == true && rightAnswer == false}" :style="progressWidth"></div>
            </div>   
        </div>

    </div>
</template>
  
<script>
import { mapGetters } from 'vuex'
export default {
    name: 'ProgressBar',
    props: {
        showRightAnswers: Boolean,
        rightAnswer: Boolean,
        progressName: String,
        answerVotes: Number,
        summaryVotes: Number
    },
    computed: {
      ...mapGetters([
          "actualView"
      ]),
      formattedProgressText() {
      return `${this.progressName} (${this.answerVotes} человек)`;
    },
        progressWidth(){
            console.log(this.showRightAnswers)
            if (this.answerVotes === 0) {
                return { "width": 0}
            }
            else{
                return { "width": ( this.answerVotes / this.summaryVotes * 100) + "%"}
            }
        }
    },
    methods: {
        getImage() {
            return require(`@/assets/images/Zambon-2/tick.svg`)
        }
    }  
}
</script>
  
<style>
    .progress-text{
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 20px;
        line-height: 27px;
        color: #000000;
        margin-bottom: 6px;
    }
    .progress{
        height: 15px;
        border: 1px solid #0099A1;
        width: 100%;
    }
    .progress-bar{
        height: 15px;
        background: #0099A1;        
    }
    .progress-wrong{
        height: 15px;
        border: 1px solid #AAAAAA !important;
        width: 100%;
    }
    .progress-bar-wrong{
        height: 15px;
        background: #AAAAAA;        
    }
    .progress-wrapper{
        /* margin-right: 139px; */
        /* height: 73px; */
        min-height: 73px;
        /* margin-top: 20px; */
        display: flex;
        width: 100%;
        align-items: end;
    }
    .progress-image-column{
        /* position: absolute;
        margin-left: -55px;
        margin-top: 10px; */

        display: flex;
        /* justify-content: center; */
        align-items: center;
        width: 65px;
        height: 100%;
    }
    .progress-image{

    }
    
    .progress-text-bar{
        display: flex;
        flex-direction: column;
        width: 100%;
    }
</style>
  
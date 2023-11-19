<template>
    <div class="progress-wrapper">      
        <div class="progress-image">
            <img
                v-if="rightAnswer && showRightAnswers"
                :src='getImage()' alt="image">
        </div>

        <div class="progress-text" v-html="formattedProgressText"></div>

        <div class="progress">
            <div class="progress-bar" :style="progressWidth"></div>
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
        font-size: 18px;
        line-height: 22px;
        color: #000000;
        margin-bottom: 6px;
    }
    .progress{
        height: 15px;
        /* max-width: 1240px;
        width: 100%; */
        /* width: 55vw; */
        border: 1px solid #0099A1;
        min-width: 35vw !important;
    }
    .progress-bar{
        height: 15px;
        background: #0099A1;
    }
    .progress-wrapper{
        margin-right: 139px;
        height: 63px;
        margin-top: 20px;
    }
    .progress-image{
        position: absolute;
        margin-left: -55px;
        margin-top: 10px;
    }
    
</style>
  
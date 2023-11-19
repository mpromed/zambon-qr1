<template>
    <div>
        <div class="chart-qr">
          
          <!-- <ProgressBar
            v-for="answer in questionsQR.answers"
            :key="answer.id"
            :progressName = answer.name
            :answerVotes = answerVotes(answer.id)
            :summaryVotes = summaryVotes
          /> -->

          <div
          v-if="isLoaded"
          :class="{'progress-bars-wrap': sessionInfo.voting.variants.length > 8,
                  'progress-bars': sessionInfo.voting.variants.length < 8}"
          >
            
              <ProgressBar
                v-for="answer in sessionInfo.voting.variants"
                :key="answer.id"
                :progressName = answer.name
                :showRightAnswers = actualView.bodyContent[0].showRightAnswers
                :rightAnswer = answer.is_right
                :answerVotes = answerVotes(answer.id)
                :summaryVotes = summaryVotes
              />
        </div>

          
        </div>
    </div>
</template>
  
<script>
import { mapGetters } from 'vuex'
import axios from 'axios'
import ProgressBar from "@/components/ProgressBar.vue"

export default {
    name: 'ChartQR',
    data() {
      return {
        sessionInfo: {},
        summaryVotes: 0,
        isLoaded: false,

        // sessionQR: "cca8a3b7-52db-4f22-a48a-284ee6cc7043",
        // questionsQR: "",

      }
    },
    components: {
      ProgressBar
    },
    computed: {
      ...mapGetters([
          "sessionQR",
          // "questionsQR",
          "serverURL",
          "actualView"
      ]),
      
      // summaryVotes(){
       
        // if (this.sessionInfo) {
        //   const result = this.sessionInfo.result?.reduce( ( sum, { votes } ) => sum + votes , 0)
        //   return result
        // }
        // else{
        //   return 0
        // }

      // },

    },
    methods: {
        answerVotes(answerId){
          if (this.sessionInfo)  {
            return this.sessionInfo.results[answerId]
          }

          // const answerVotes = this.sessionInfo.result?.find( e => e.id === answerId)
          // if (answerVotes) {
          //   return answerVotes.votes
          // }       
          
          
        },

        getSessionInfo(){
          axios({
            method: 'get',
            url: `${this.serverURL}/voting/${this.sessionQR}/results`,
          })
          .then((questionData) => {
            this.sessionInfo = questionData.data.data
            console.log(this.sessionInfo)

            const sumValues = obj => Object.values(obj).reduce((a, b) => a + b, 0)
            this.summaryVotes = sumValues(this.sessionInfo.results)
            this.isLoaded = true
          })
          .catch((error) => {
            console.log('Ошибка:');
            console.log(error)
            return error
          })
        },
        
               
        // async getVotes(session) {
        //   try {
        //     const rawResponse = await fetch(
        //       `https://mproqrservice.ru/medicine/api/v1/voting/results?id=${session}`,              
        //       {
        //         method: "GET",
        //         headers: {
        //           Accept: "application/json",
        //           "Content-Type": "application/json",
        //         },
        //       }
        //     );
        //     return await rawResponse.json();
        //   } catch (e) {
        //     return { error: 1 };
        //   }
        // },

        // async getSessionInfo(){
        //   const votes = await this.getVotes(this.sessionQR)
        //   this.sessionInfo = votes
        // }
      
    },
    mounted() {        
      this.getSessionInfo()
      console.log(this.actualView)
    }
}
</script>
  
<style>
  
</style>
  

<template>
    <div class="qr-wrapper">
        <qrcode-vue :value="valueQR" :size="size" level="H" />
        <!-- <div ref="qrelement" class="qr-element">

        </div> -->
    </div>
</template>
  
<script>
import { mapGetters, mapActions } from 'vuex'
import QrcodeVue from 'qrcode.vue'
import axios from 'axios'

export default {
    name: 'InfoQR',
    data() {
      return {
        valueQR: '',
        size: 420,
      }
    },
    props: {
        contentQR: {}
    },
    components: {
      QrcodeVue
    },
    computed: {      
      ...mapGetters([
        "serverURL",
        "votingURL"
      ])
    },
    methods: {
      handleResize() {
      // Получаем ширину окна браузера
      const windowWidth = window.innerWidth;
      
      // В зависимости от ширины окна устанавливаем значение size
      if (windowWidth < 481) {
        this.size = 300;
      } else if(windowWidth < 1520) {
        this.size = 360;
      } else {
        this.size = 420;
      }
    },
      ...mapActions([
        "setSessionQR",
        "setQuestionsQR"
      ]),
    
      createSessionQR(){
        axios({
          url: `${this.serverURL}/voting/new`,
          method: 'post',
          data: this.contentQR.questionsObject
        })
        .then((response) => {
          this.valueQR = this.votingURL + "?uuid=" + response.data.data.uuid
          this.setSessionQR(response.data.data.uuid)
          this.setQuestionsQR(response.data.data)
        })
        .catch(function (error) {
          console.log(error);
        })        
      },      

      //   async sendVoteQuestions(questionsObject) {
      //   try {
      //     const rawResponse = await fetch(
      //       "https://mproqrservice.ru/medicine/api/v1/voting/qrcode",
      //       {
      //         method: "POST",
      //         headers: {
      //           Accept: "application/json",
      //           "Content-Type": "application/json",
      //         },
      //         body: JSON.stringify(questionsObject),
      //       }
      //     );
      //     return await rawResponse.json();
      //   } catch (e) {
      //     return { error: 1 };
      //   }
      // },

      // async getQR(questionsObj) {
      //   const { qrcode, session, error } = await this.sendVoteQuestions(questionsObj);
      //   this.setSessionQR(session),
      //   this.setQuestionsQR(this.contentQR.questionsObject)
        
      //   const bodyBlock = this.$refs.qrelement
      //   bodyBlock.innerHTML = "";

      //   if (error) {
      //     bodyBlock.innerHTML =
      //       "<h2>Нет связи с сервером :( </h2><div>Нажмите далее для продолжения<div>";
      //   } else {
      //     var image = new Image();
      //     image.src = qrcode;
      //     image.style.width = "99%"
      //     bodyBlock.appendChild(image);          
      //   }
      // }
    },
    mounted() {
        // this.getQR(this.contentQR.questionsObject)
            // Добавляем слушатель изменений размеров окна
    window.addEventListener("resize", this.handleResize);
    // Вызываем метод handleResize для установки начального значения size
    this.handleResize();
        this.createSessionQR()
    },
}
</script>
  
<style>
    .qr-wrapper{
        display: flex;
        justify-content: center;
        padding: 30px;
    }
    .qr-element{
        width: 420px;
        height: 420px;
    }
    @media screen and (max-width: 480px){
      .qr-wrapper{
        padding: 5px;
    }
      .qr-element{
        width: 300px;
        height: 300px;
    }
    }
</style>
  

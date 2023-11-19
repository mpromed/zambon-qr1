<template>
    <div
      class="modal-answer-warning-wrapper"
    >
        <div class="modal-answer-warning">
            <div class="answer-warning-header">Внимание!</div>
            <div class="answer-warning-body">
                <div
                    v-html="warningText"
                    class="answer-warning-text">
                </div>
            </div>            
            <div class="answer-warning-footer">
                <div
                    @click="closeAnswerModal"
                    class="answer-warning-button">Ок
                </div>
            </div>
        </div>
        
    </div>      
</template>

<script>
export default {
    name: 'ModalAnswerWarning',
    props: {
        warningText: String
    },
    methods: {
        closeAnswerModal() {
            this.$emit("closeAnswerModal")
        }
    }
}
</script>

<style>
    .modal-answer-warning-wrapper{
        display: flex;
        align-items: center;
        justify-content: center;
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
    }
    .modal-answer-warning{
        display: flex;
        flex-direction: column;
        width: 1180px;
        height: 383px;
        padding-left: 100px;
        padding-right: 100px;
        border: 3px solid #FF0000;
        background: #FFFFFF;
    }
    .answer-warning-header{
        display: flex;
        justify-content: center;
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 700;
        font-size: 36px;
        line-height: 49px;
        text-align: center;
        color: #FF0000;
        margin-top: 22px;
    }
    .answer-warning-body{
        display: flex;
        justify-content: center;
        flex-grow: 1;
    }
    .answer-warning-text{
        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 20px;
        line-height: 160%;
        color: #000000;        
    }
    .answer-warning-footer{
        display: flex;
        justify-content: center;
    }
    .answer-warning-button{
        width: 300px;
        height: 50px;
        border: 1px solid #FF0000;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        margin-top: 40px;
        margin-bottom: 60px;

        font-family: 'Open Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 20px;
        line-height: 27px;
        text-align: center;
        color: #FF0000;
        
    }
    
</style>

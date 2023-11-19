<template>
    <div class="answer-hint">
       
    </div>
</template>

<script>
export default {
    name: 'AnswerHint',
    props: {
      numberTry: Number
    },
    computed:{
        remainedTry(){
            return 3 - this.numberTry
        }
    }
}
</script>

<style>
    
</style>
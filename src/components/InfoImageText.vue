<template>

    <div class="content-image-text">
        <div class="content-image-text-left">
            <img
                :src="getImage()" alt="image" 
                class="content-image-text-image"
            >
        </div>
        <div 
            v-html="text"
            class="content-image-text-right"
        >
        </div>
    </div>

</template>
  
<script>

export default {
    name: 'InfoImageText',
    props: {
        image: String,
        text: String
    },
    methods: {
        getImage() {
            return require(`@/assets/images/${this.image}`)
        }
    }    
}
</script>
  
<style>
    .content-image-text{
        display: flex;
        width: 100%;
        padding-left: 120px;
        padding-right: 120px;
    }
    .content-image-text-left{
        width: 30%;
    }
    .content-image-text-right{
        width: 70%;
        padding-left: 65px;
       
        font-family: 'Inter', sans-serif;
        font-style: normal;
        font-weight: 300;
        font-size: 20px;
        line-height: 24px;
        color: #000000;    
    }
    .content-image-text-right > p{
        margin-top: 14px;
        margin-bottom: 14px;
    }
    .content-image-text-image{
        width: 100%;
    }
</style>
  
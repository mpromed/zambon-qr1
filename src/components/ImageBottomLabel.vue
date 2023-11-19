<template>
    <div
    v-html="textBottomLabel"
    class="image-bottom-label">
    </div>
</template>
  
<script>

export default {
    name: 'ImageBottomLabel',
    props: {
        textBottomLabel: String
    }    
}
</script>
  
<style>
    
</style>
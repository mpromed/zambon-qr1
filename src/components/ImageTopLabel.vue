<template>
    <p class="font-inter-normal text-sm text-slate-600 absolute z-20 left-2 top-8 bg-amber-50 bg-opacity-70 px-2 py-1 rounded-md"> 
        {{textTopLabel}}
    </p>
</template>
  
<script>

export default {
    name: 'ImageTopLabel',
    props: {
        textTopLabel: String
    }
}
</script>
  
<style>

</style>
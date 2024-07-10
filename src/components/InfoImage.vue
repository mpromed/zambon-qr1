<template>
    <div
    v-if="contentImage.length === 2"
    class="content-image-double"
    >

        <div
        v-for="(item, index) in contentImage"
        :key="index"
        class="content-image-double-item"
        >
            
            <img
            v-if="item.image"
            :src="getImage(index)" alt="image">

            <!-- <ImageTopLabel
            v-if="item.topLabel"
            :textTopLabel = item.topLabel
            /> -->

            <ImageBottomLabel
            v-if="item.bottomLabel"
            :textBottomLabel = item.bottomLabel
            />

            <ImageBottomLabelSecond
            v-if="item.secondBottomLabel"
            :textBottomLabel = item.secondBottomLabel
            />
        </div>    

    </div>
    <div
        v-else-if="contentImage.length === 1"
        class="content-image-single"

    >
        <div v-if="contentImage[0].isIcon && onGeneralBorder != true" class="icon-image">
            <img
            v-if="contentImage[0].image"
            :src="getImage(0)" alt="image" 
            >
        </div>

        <div v-if="contentImage[0].isIcon && onGeneralBorder" class="icon-image-general">
            <img
            v-if="contentImage[0].image"
            :src="getImage(0)" alt="image" 
            >
        </div>



        <div v-if="contentImage[0].isRightBottom" class="right-bottom-image">
            <img
            v-if="contentImage[0].image"
            :src="getImage(0)" alt="image" 
            >
        </div>

        <div 
        :class="{'image-width-100-percent': contentImage[0].imageWidthPercent===100,
                'image-medium-center': centerImage,
                'bigger-image': internalId == 9}"
        class="image-single"
        v-if="!contentImage[0].isIcon && !contentImage[0].isRightBottom"
        >
            <img
            v-if="contentImage[0].image"
            :src="getImage(0)" alt="image" 
            >

            <!-- <ImageTopLabel
            v-if="contentImage[0].topLabel"
            :textTopLabel = contentImage[0].topLabel
            /> -->
            
            <ImageBottomLabel
            v-if="contentImage[0].bottomLabel"
            :textBottomLabel = contentImage[0].bottomLabel
            />
            
        </div>
        
    </div>
    

</template>
  
<script>

// import ImageTopLabel from '@/components/game/ImageTopLabel.vue'
import ImageBottomLabel from '@/components/ImageBottomLabel.vue'
import ImageBottomLabelSecond from '@/components/ImageBottomLabelSecond.vue'
import { mapGetters } from 'vuex'

export default {
  name: 'InfoImage',
  components: {
    // ImageTopLabel,
    ImageBottomLabel,
    ImageBottomLabelSecond
  },
  props: {
    contentImage: {
      type: Array,
      required: true
    },
    onGeneralBorder: {
      type: Boolean,
      required: true
    },
    centerImage: {
      type: Boolean,
      required: true
    },
    totalLines: {
      type: Number,
      required: false
    },
    internalId: {
      type: Number,
    }
  },
  methods: {
    getImage(index) {
      return require(`@/assets/images/${this.contentImage[index].image}`)
    },
    logData() {
    }
  },
  computed: {
    ...mapGetters([
        "actualView",
    ])
  },
  mounted() {
    // Вызовим logData, когда компонент будет смонтирован
    this.logData();
  }
}
</script>
  
<style>
.bigger-image{
  height: 50vh;
}
.bigger-image img{
  height: 50vh;
}
</style>
  
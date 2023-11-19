<template>
    <div class="footer-buttons">
        <FooterButton
        v-for="(item, index) in actualView.footerButtonList"
        :key="index"
        :buttonData = item
        :buttonStyle = "item.action"
        @buttonClick = buttonClick($event)
        />

        <ModalWarning
        v-if="showModal || showAnswerModal"
        :correct = "correct"
        :warningText = "warningText"
        @closeModal = "closeModal"
        @modalButtonClick = "modalButtonClick"
        />
<!-- 
        <ModalAnswerWarning
        v-if="showAnswerModal"
        :warningText = "warningAnswerText"
        @closeAnswerModal = "closeAnswerModal"
        /> -->

    </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { mapActions } from 'vuex'
import FooterButton from "@/components/FooterButton.vue"
import ModalWarning from "@/components/ModalWarning.vue"


export default {
    name: 'FooterButtons',
    components: {
        FooterButton,
        ModalWarning
        
    },
    data() {
        return {
            showModal: false,
            correct: false,
            warningText: "",
            showAnswerModal: false,
            warningAnswerText: "",
        }
    },
    computed: {
        ...mapGetters([
            "actualView",
            "actualProperty",
            "completed",
            "stepNumber",
            "testId"
        ])        
    },
    methods: {
        ...mapActions([
            "nextStep",
            "previousStep",
            "returnActualView",
            "setCompleted",
            "setCurrentAnswer",
            "setManyCurrentAnswer",
            "SEND_DATA_TO_API",
            "newStart",
            "increaseIndicator",
            "hierarchyReturn",
            "doAction"
        ]),
        buttonClick(action){
            if (action === 'next') {
                if (this.completed) {
                    this.nextStep()
                }
                else {
                    if (this.actualView.type === "answersButtons") {
                        if (this.actualView.notValidate) {     
                            if (this.actualProperty.currentAnswer!== null) {
                                this.SEND_DATA_TO_API(
                                {
                                    "type": this.actualView.type,
                                    "currentAnswer": this.actualProperty.currentAnswer,
                                    "isRight": true,
                                    "numberTry": this.actualProperty.numberTry
                                }
                                )
                                
                                // this.setCompleted(true)
                                this.increaseIndicator(1)
                                this.nextStep()
                            }
                            else{
                                this.openModal("notCorrect", "Выберите лечебную тактику", 1000, ()=>{})
                            }                            
                        }
                        else {
                            if (this.actualProperty.currentAnswer !== null && this.actualView.bodyButtons[this.actualProperty.currentAnswer].isRight) {
                                
                                this.SEND_DATA_TO_API(
                                    {
                                        "type": this.actualView.type,
                                        "currentAnswer": this.actualProperty.currentAnswer,
                                        "isRight": true,
                                        "numberTry": this.actualProperty.numberTry
                                    }
                                )
                                
                                // this.setCompleted(true)
                                this.increaseIndicator(1)
                                this.openModal("correct", "Диагноз верный!", 1000, () =>{this.nextStep()})
                            }
                            else {                        
                                // if (this.actualProperty.numberTry === 2) {
                                //     this.actualProperty.numberTry += 1
                                //     this.SEND_DATA_TO_API(
                                //         {
                                //             "type": this.actualView.type,
                                //             "currentAnswer": this.actualProperty.currentAnswer,
                                //             "isRight": false,
                                //             "numberTry": this.actualProperty.numberTry
                                //         }
                                //     )
                                //     this.setCompleted(true)
                                //     this.openModal("notCorrect", "Диагноз не верный!", 1000, ()=>{
                                //         this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                //             this.setTrueAnswer()
                                //         })
                                //     })
                                    // console.log(this.actualProperty)
                                    // this.openAnswerModal("Диагноз не верный!", 1000, ()=>{
                                    //     this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                    //         this.setTrueAnswer()
                                    //     })
                                    // })

                                //     this.increaseIndicator(1)
                                // }
                                // else if (this.actualProperty.numberTry < 2){
                                    // this.SEND_DATA_TO_API(
                                    //     {
                                    //         "type": this.actualView.type,
                                    //         "currentAnswer": this.actualProperty.currentAnswer,
                                    //         "isRight": false,
                                    //         "numberTry": this.actualProperty.numberTry
                                    //     }
                                    // )
                                    // this.actualProperty.numberTry += 1

                                    // console.log(this.actualProperty.currentAnswer)
                                    if (this.actualProperty.currentAnswer === null) {
                                        this.openModal("notCorrect", "Выберите ответ", 1000, ()=>{})                                        
                                    }
                                    if (this.actualProperty.currentAnswer !== null) {
                                        this.openModal("notCorrect", "Диагноз неверный!", 1000, ()=>{})                                        
                                    }
                                    else{
                                    // console.log(this.actualView.bodyButtons[this.actualProperty.currentAnswer].warningText)
                                        // this.openModal("notCorrect", "Диагноз не верный!<p>Скорректируйте, пожалуйста.", 1000, ()=>{})
                                        this.openAnswerModal(this.actualView.bodyButtons[this.actualProperty.currentAnswer].warningText, ()=>{})
                                    }
                                // }
                            }
                        }
                    }

                    // 
                    else if (this.actualView.type === "manyAnswersButtons") {
                        let notAnswer = 0
                        let rightAnswer = 0
                        let correctness = ""
                        
                        for (let i = 0; i < this.actualView.bodyButtons.length; i++) {
                            if (this.actualView.bodyButtons[i].isRight === false) {
                                if (this.actualProperty.buttonsList[i] === true) {
                                    notAnswer +=1
                                    // console.log("notAnswer: " + notAnswer)
                                }
                            }
                            else if (this.actualView.bodyButtons[i].isRight === true) {
                                if (this.actualProperty.buttonsList[i] === false) {
                                    // notAnswer +=1
                                    // console.log("notAnswer: " + notAnswer)
                                } else {
                                    rightAnswer +=1
                                    // console.log("rightAnswer: " + rightAnswer)
                                }
                            }
                        }
                        let correctText = ""
                        if(this.actualView.bodyButtons.length < 9){
                            if (rightAnswer < 2 && notAnswer > 0) {
                                correctness = "notCorrect"
                                correctText = "Назначены лишние исследования."
                                this.openModal(correctness, correctText, 1000, ()=>{this.openModal(correctness, "Назначены не все необходимые исследования", 1000, ()=>{})})
                            }
                            if (rightAnswer < 2 && notAnswer === 0) {
                                correctness = "notCorrect"
                                correctText = "Назначены не все необходимые исследования"
                                this.openModal(correctness, correctText, 1000, ()=>{})
                            }
                            if (rightAnswer === 2 && notAnswer > 0) {
                                correctness = "notCorrect"
                                correctText = "Назначены лишние исследования."
                                this.openModal(correctness, correctText, 1000, ()=>{})
                            }
                            else if (rightAnswer === 2 && notAnswer === 0) {
                                correctness = "correct"
                                correctText = "Исследования назначены верно"
                                this.openModal(correctness, correctText, 1000, ()=>{this.nextStep()})
                            }
                        } else {
                            if (rightAnswer === 3 && notAnswer === 0) {
                                correctness = "correct"
                                correctText = "Лечение назначено верно!"
                                this.openModal(correctness, correctText, 1000, ()=>{this.nextStep()})
                            } else {
                                correctness = "notCorrect"
                                correctText = "Скорректируйте лечение"
                                this.openModal(correctness, correctText, 1000, ()=>{})
                            }
                        }

                        if (correctness === "correct") {

                            this.SEND_DATA_TO_API(
                                {
                                    "type": this.actualView.type,
                                    "currentAnswer": this.actualProperty.buttonsList,
                                    "isRight": true,
                                    "numberTry": this.actualProperty.numberTry
                                }
                            )
                            
                            this.setCompleted(true)
                            this.increaseIndicator(1)
                            this.openModal(correctness, correctText, 1000, () =>{this.nextStep()})
                        }
                        // else {                        ПОПЫТКИ ПОПЫТКИ ПОПЫТКИ
                        //     if (this.actualProperty.numberTry === 2) {
                        //         this.actualProperty.numberTry += 1
                        //         this.SEND_DATA_TO_API(
                        //             {
                        //                 "type": this.actualView.type,
                        //                 "currentAnswer": this.actualProperty.buttonsList,
                        //                 "isRight": false,
                        //                 "numberTry": this.actualProperty.numberTry
                        //             }
                        //         )
                        //         this.setCompleted(true)
                        //         this.openModal(correctness, correctText, 1000, ()=>{
                        //             this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                        //                 this.setManyTrueAnswer()
                        //             })
                        //         })
                        //         // this.setManyTrueAnswer()
                        //         this.increaseIndicator(1)
                        //     }
                        //     else if (this.actualProperty.numberTry < 2){
                        //         this.SEND_DATA_TO_API(
                        //             {
                        //                 "type": this.actualView.type,
                        //                 "currentAnswer": this.actualProperty.buttonsList,
                        //                 "isRight": false,
                        //                 "numberTry": this.actualProperty.numberTry
                        //             }
                        //         )
                        //         this.actualProperty.numberTry += 1
                        //         this.openModal(correctness, correctText, 1000, ()=>{})                                
                        //     }
                        // }

                    }
                    else if (this.actualView.type === "answersCheckboxes") {
                        
                        for (let i = 0; i < this.actualView.bodyCheckboxes.length; i++) {
                            if (!this.actualView.bodyCheckboxes[i].notRequired) {
                                if (this.actualView.bodyCheckboxes[i].isRight !== this.actualProperty.checkboxList[i]) {                            
                                    if (this.actualProperty.numberTry === 2) {
                                        this.actualProperty.numberTry += 1
                                        this.SEND_DATA_TO_API(
                                        {
                                            "type": this.actualView.type,
                                            "currentAnswer": this.actualProperty.checkboxList,
                                            "isRight": false,
                                            "numberTry": this.actualProperty.numberTry
                                        }
                                        )


                                        if (this.actualView.checkboxHints !== undefined) {
                                            let answersAndRequired = []
                                            for (let k = 0; k < this.actualProperty.checkboxList.length; k++) {
                                                if (this.actualView.bodyCheckboxes[k].notRequired) {
                                                    answersAndRequired.push(true)
                                                }
                                                else {
                                                    answersAndRequired.push(this.actualProperty.checkboxList[k])
                                                }                                                
                                            }

                                            for (let j = 0; j < this.actualView.checkboxHints.length; j++) {                                                
                                                
                                                let a = answersAndRequired.toString();
                                                let b = this.actualView.checkboxHints[j].answersForHint.toString();

                                                let is_same = false
                                                if (a===b) {
                                                    is_same = true
                                                }

                                                if (is_same) {

                                                    this.openModal("partlyCorrect", this.actualView.checkboxHints[j].hintText, 2500, ()=>{
                                                        this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                                            this.setTrueCheckboxes(() => {this.setCompleted(true)})
                                                    })})

                                                    break
                                                }
                                                else{
                                                    this.openModal("notCorrect", "Выбранное лечение не верное!", 1000, ()=>{
                                                        this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                                            this.setTrueCheckboxes(() => {this.setCompleted(true)})
                                                    })})
                                                }
                                            }                                            

                                        }
                                        else {
                                            this.openModal("notCorrect", "Выбранное лечение не верное!", 1000, ()=>{
                                                this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                                    this.setTrueCheckboxes(() => {this.setCompleted(true)})
                                            })})
                                        }


                                        // this.openModal("notCorrect", "Выбранное лечение не верное!", 1000, ()=>{
                                        //     this.openModal("correct", "Даем подсказку!", 2000, ()=>{
                                        //         this.setTrueCheckboxes(() => {this.setCompleted(true)})
                                        // })})

                                        // this.setTrueCheckboxes(() => {this.setCompleted(true)})
                                        this.increaseIndicator(1)
                                        return
                                    }
                                    else if (this.actualProperty.numberTry < 2){
                                        this.actualProperty.numberTry += 1

                                        this.SEND_DATA_TO_API(
                                        {
                                            "type": this.actualView.type,
                                            "currentAnswer": this.actualProperty.checkboxList,
                                            "isRight": false,
                                            "numberTry": this.actualProperty.numberTry
                                        }
                                        )

                                        
                                        if (this.actualView.checkboxHints !== undefined) {
                                            let answersAndRequired = []
                                            for (let k = 0; k < this.actualProperty.checkboxList.length; k++) {
                                                if (this.actualView.bodyCheckboxes[k].notRequired) {
                                                    answersAndRequired.push(true)
                                                }
                                                else {
                                                    answersAndRequired.push(this.actualProperty.checkboxList[k])
                                                }                                                
                                            }

                                            for (let j = 0; j < this.actualView.checkboxHints.length; j++) {                                                
                                                
                                                let a = answersAndRequired.toString();
                                                let b = this.actualView.checkboxHints[j].answersForHint.toString();

                                                let is_same = false
                                                if (a===b) {
                                                    is_same = true
                                                }

                                                if (is_same) {
                                                    this.openModal("partlyCorrect", this.actualView.checkboxHints[j].hintText, 2500, ()=>{})
                                                    break
                                                }
                                                else{
                                                    this.openModal("notCorrect", "Скорректируйте лечение!", 1000, ()=>{})
                                                }
                                            }                                            

                                        }
                                        else {
                                            this.openModal("notCorrect", "Скорректируйте лечение!", 1000, ()=>{})
                                        }

                                        return
                                    }                                
                                }
                            }
                        }
                        
                        this.SEND_DATA_TO_API(
                            {
                                "type": this.actualView.type,
                                "currentAnswer": this.actualProperty.checkboxList,
                                "isRight": true,
                                "numberTry": this.actualProperty.numberTry
                            }
                        )
                        
                        this.setCompleted(true)
                        this.increaseIndicator(1)
                        this.openModal("correct", "Лечение верное!", 1000, () =>{this.nextStep()})
                    }
                    else if (this.actualView.type === "sections"){

                        for (let i = 0; i < this.actualProperty.viewedSections.length; i++) {
                            if (!this.actualProperty.viewedSections[i]) {
                                this.openModal("notCorrect", "Осмотр проведен не полностью!", 1000, ()=>{})
                                return
                            }
                        }
                        this.SEND_DATA_TO_API(
                            {
                                "type": this.actualView.type
                            }
                        )

                        this.setCompleted(true)
                        this.increaseIndicator(1)
                        this.nextStep()
                    }
                    else if (this.actualView.type === "info"){
                        if ((this.actualView.acceptCheckbox) && (this.actualProperty.acceptCheckbox === false)) {
                            this.openModal("notCorrect", "Поставьте галочку в графе “Принимаю”, чтобы продолжить", 2000, ()=>{})
                            return
                        }
                        this.SEND_DATA_TO_API(
                            {
                                "type": this.actualView.type
                            }
                        )

                        this.setCompleted(true)
                        this.increaseIndicator(1)
                        this.nextStep()
                    }
                }
            }
            if (action === 'previous') {
                this.previousStep()
            }
            if (action === 'return') {
                this.returnActualView()
            }
            if (action === 'hierarchyReturn') {
                this.hierarchyReturn()
            }
            if (action === 'startAgain') {
                this.newStart()
            }
            if (action === 'toChoicePatient') {
                window.open ('https://focusonfop.ru/virtualnyj-paczient/','_self',false)
            }
            if (action.name === 'jumpToStep') {
                this.doAction(action)
            }
            
        },
        

        async openModal(correct, warningText, showTime, callback){
            this.correct = correct
            this.showModal = true
            this.warningText = warningText
            if(this.actualView.modalButton && correct === "correct")
                
                while(this.showModal){
                    await new Promise(() => {});                  
                }

            await this.sleep(showTime)
            this.showAnswerModal = false
            this.showModal = false
            callback()
        },
        closeModal(){
            this.showModal = false
            this.showAnswerModal = false
            // console.log("Close Modal")
            // console.log("this.showModal: " + this.showModal)
        },

        modalButtonClick(){
            this.closeModal()
            this.nextStep() 
        },

        openAnswerModal(warningText, callback){
            this.showAnswerModal = true
            this.warningAnswerText = warningText
            callback()
        },
        closeAnswerModal(){
            this.showAnswerModal = false
        },

        setTrueAnswer(){
            for (let i = 0; i < this.actualView.bodyButtons.length; i++) {
                if (this.actualView.bodyButtons[i].isRight) {
                    this.setCurrentAnswer(i)
                }
            }
        },
        setManyTrueAnswer(){
            for (let i = 0; i < this.actualView.bodyButtons.length; i++) {
                    this.setManyCurrentAnswer({"number": i, "value": this.actualView.bodyButtons[i].isRight})
            }
        },

        async setTrueCheckboxes(callback){
            for (let i = 0; i < this.actualView.bodyCheckboxes.length; i++) {
                this.actualProperty.checkboxList[i] = this.actualView.bodyCheckboxes[i].isRight
            }
            // await this.sleep(1000)
            callback()
        },

        sleep(ms) {
            return new Promise((resolve) => setTimeout(resolve, ms));
        }       
        
    }
    
}
</script>

<style>
    
</style>

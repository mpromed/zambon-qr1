import { createStore } from 'vuex'
import axios from 'axios'

export default createStore({
  state: {
    testId: 0,
    testData: {},
    gameData: [],
    actualView: {},
    actualProperty: {},
    stepNumber: 0,
    propertyList: [],
    tolalIndicators: 0,
    numberIndicator: 0,
    stackHS: [],
    feedback: {    
      isSent: false,
      useful: true,      
      complexity: 0,
      frequency: 0,
      disagreeDiagnosis: false,
      stars: 0,
      comment: '',
      interestingCase: '',
      totalLines: 0
    },
    windowHeight: window.innerHeight,
    questionsQR: {},
    sessionQR: "",
    // serverPath: "https://dev1.med-game.ru", //develop
    // serverURL: "https://dev1.med-game.ru/api/v1",

    serverPath: "https://tech2.med-game.ru", //prod
    serverURL: "https://tech2.med-game.ru/api/v1",


    // votingURL: "http://localhost:8081/",
    // votingURL: "https://med-game.ru/sites/default/files/vp/voting/",
    // votingURL: "https://1305a.github.io/voting/",
    votingURL: "https://qrvoting.med-game.ru/mob/index.html",
    // votingURL: "http://192.168.0.108:8081/",
       

    sessionQR1: "",
    sessionQR2: "",
    sessionQR3: ""
  },
  getters: {
    gameData(state){
      return state.gameData
    },
    stepNumber(state){
      return state.stepNumber
    },
    actualView(state){
      console.log(state.actualView.bodyContent)
      return state.actualView
    },
    actualProperty(state){
      return state.actualProperty
    },
    completed(state){
      return state.actualProperty.completed
    },
    feedback(state){
      return state.feedback
    },
    tolalIndicators(state){
      return state.tolalIndicators
    },
    numberIndicator(state){
      return state.numberIndicator
    },
    windowHeight(state){
      return state.windowHeight
    },
    stackHS(state){
      return state.stackHS
    },
    sessionQR(state){
      return state.sessionQR
    },
    questionsQR(state){
      return state.questionsQR
    },
    sessionQR1(state){
      return state.sessionQR1
    },
    sessionQR2(state){
      return state.sessionQR2
    },
    sessionQR3(state){
      return state.sessionQR3
    },
    serverURL(state){
      return state.serverURL
    },
    votingURL(state){
      return state.votingURL
    }
  },
  mutations: {
    SET_TESTDATA_TO_STATE(state, testData) {
      state.testData = testData
      state.testId = testData.data.data.id
    },
    SET_GAMEDATA_TO_STATE(state, gameData) {
      state.gameData = gameData
    },
    setStepNumber(state, stepNumber){
      state.stepNumber = stepNumber
    },
    setActualView(state, actualView){
      state.actualView = actualView
    },
    createEmptyPropertyList(state, gameDataQuestions) {
      const propertyList = state.propertyList
      if (propertyList.length > 0) {
        return        
      }
      const gameData = gameDataQuestions
      let indicatorCount = 0
      
      for (let i = 0; i < gameData.length; i++) {
        let currentProperty = {}
        
        indicatorCount += 1

        currentProperty.completed = false
        if (gameData[i].body.type === "sections") {
          currentProperty.viewedSections = []
          for (let j = 0; j < gameData[i].body.sections.length; j++) {
            indicatorCount += 1
            currentProperty.viewedSections.push(false)
          }
        }
        else if (gameData[i].body.type === "answersButtons") {
          currentProperty.currentAnswer = null
          currentProperty.numberTry = 0
        }
        else if (gameData[i].body.type === "manyAnswersButtons") {
          currentProperty.buttonsList = []
          for (let j = 0; j < gameData[i].body.bodyButtons.length; j++) {
            currentProperty.buttonsList.push(false)
          }
          currentProperty.numberTry = 0
        }
        else if (gameData[i].body.type === "answersCheckboxes") {
          currentProperty.checkboxList = []
          for (let j = 0; j < gameData[i].body.bodyCheckboxes.length; j++) {
            currentProperty.checkboxList.push(false)
          }
          currentProperty.numberTry = 0
        }
        if (gameData[i].body.acceptCheckbox) {
          currentProperty.acceptCheckbox = false
        }
        
        propertyList.push(currentProperty)
        
      }
      state.propertyList = propertyList
      state.tolalIndicators = indicatorCount
    },
    setActualProperty(state, stepNumber){
      state.actualProperty = state.propertyList[stepNumber]
    },

    setCurrentAnswer(state, answerNumber){
      state.actualProperty.currentAnswer = answerNumber
      // const oldObj = state.currentAnswersState[state.stepNumber]
      // const newObj = {...oldObj, currentAnswer: answerNumber,}
      // Vue.set(state.currentAnswersState, state.stepNumber, newObj)
    },
    setManyCurrentAnswer(state, answerNumberValue){

      // Vue.set(state.actualProperty.buttonsList, answerNumberValue.number, answerNumberValue.value)
      state.actualProperty.buttonsList[answerNumberValue.number] = answerNumberValue.value

    },
    changeAnswerCheckbox(state, checkboxNumber){      
      // state.actualProperty.checkboxList[checkboxNumber] = !state.actualProperty.checkboxList[checkboxNumber]
      // Vue.set(state.actualProperty.checkboxList, checkboxNumber, !state.actualProperty.checkboxList[checkboxNumber])
      state.actualProperty.checkboxList[checkboxNumber] = !state.actualProperty.checkboxList[checkboxNumber]
    },
    setCompleted(state, completed){
      state.actualProperty.completed = completed
    },
    setFeedbackItem(state, feedbackItem){
      state.feedback[feedbackItem.name] = feedbackItem.value
    },
    setAcceptCheckbox(state, acceptCheckbox){
      state.actualProperty.acceptCheckbox = acceptCheckbox
    },
    setViewedSection(state, numberSection){
      state.actualProperty.viewedSections[numberSection] = true
    },
    increaseIndicator(state, indicatorValue){
      state.numberIndicator += indicatorValue
    },    
    clearState(state){
      state.propertyList.length = 0
      state.feedback = {    
        isSent: false,
        useful: true,      
        complexity: 0,
        frequency: 0,
        disagreeDiagnosis: false,
        stars: 0,
        comment: '',
        interestingCase: ''
      }
      state.numberIndicator = 0
    },
    setWindowHeight(state, windowHeight){
      state.windowHeight = windowHeight
    },
    addToStackHS(state, newElement){
      state.stackHS.push(newElement)
    },
    hierarchyReturn(state){
      const lastElement = state.stackHS.pop()
      state.actualView = lastElement
    },
    setSessionQR(state, session){
      state.sessionQR = session
    },
    setQuestionsQR(state, questionsQR){
      state.questionsQR = questionsQR
    },
    setSessionQR1(state, session){
      state.sessionQR1 = session
    },
    setSessionQR2(state, session){
      state.sessionQR2 = session
    },
    setSessionQR3(state, session){
      state.sessionQR3 = session
    },
    updateTotalLines(state, lines) {
      state.totalLines += lines;
    }
    

  },
  actions: {
    // GET_DATA_FROM_API({commit},state, testNumber){
    //   // return axios(`https://tech1.med-game.ru/api/v1/test/${testNumber}`, {
    //   //   method: "GET"
    //   // })
    //   return axios(`${state.serverPath}/api/v1/test/${testNumber}`, {
    //     method: "GET"
    //   })
    //     .then((testData) => {
    //       commit('SET_TESTDATA_TO_STATE', testData)
    //       return testData.data.data.questions
    //     })
    //     .then((gameDataQuestions) => {
    //       commit('SET_GAMEDATA_TO_STATE', gameDataQuestions)
    //       return gameDataQuestions
    //     })
    //     .then((gameDataQuestions) => {
    //       commit('createEmptyPropertyList', gameDataQuestions)
    //       return gameDataQuestions
    //     })
    //     .then((gameDataQuestions) => {
    //       commit('setStepNumber', 0)
    //       return gameDataQuestions[0].body
    //     })
    //     .then((gameDataQuestionsActual) => {
    //       commit('setActualView', gameDataQuestionsActual)
    //       return 0
    //     })
    //     .then((stepNumber) => {
    //       commit('setActualProperty', stepNumber)
    //       return
    //     })
    //     .catch((error) => {
    //       console.log('Ошибка:');
    //       console.log(error)
    //       return error
    //     })
    // },
    GET_DATA_FROM_API({commit, dispatch, state},testNumber){
      return axios(`${state.serverPath}/api/v1/test/${testNumber}`, {
        method: "GET"
      })
        .then((testData) => {
          commit('SET_TESTDATA_TO_STATE', testData)
          return testData.data.data.questions
        })
        .then((gameDataQuestions) => {
          commit('SET_GAMEDATA_TO_STATE', gameDataQuestions)
          return gameDataQuestions
        })
        .then((gameDataQuestions) => {
          commit('createEmptyPropertyList', gameDataQuestions)
          return gameDataQuestions
        })
        .then((gameDataQuestions) => {
          commit('setStepNumber', 0)
          return gameDataQuestions[0].body
        })
        .then((gameDataQuestionsActual) => {
          dispatch('setActualView', gameDataQuestionsActual)
          return 0
        })
        .then((stepNumber) => {
          dispatch('setActualProperty', stepNumber)
          return
        })
        
        
        // .then((gameDataQuestionsActual) => {
        //   commit('setActualView', gameDataQuestionsActual)
        //   return 0
        // })
        // .then((stepNumber) => {
        //   commit('setActualProperty', stepNumber)
        //   return
        // })
        // .then((store, state) => {
        //   console.log('state.restart: ' + state.restart)
        //   if(state.restart){
        //     return store.dispatch('nextStep')
        //   }
        // })
        .catch((error) => {
          console.log('Ошибка:');
          console.log(error)
          return error
        })
    },
    GET_DATA_FROM_LOCAL({commit, dispatch, state}, testData){
      commit('SET_TESTDATA_TO_STATE', testData)
      commit('SET_GAMEDATA_TO_STATE', testData.data.data.questions)
      commit('createEmptyPropertyList', testData.data.data.questions)
      commit('setStepNumber', 0)
      return dispatch('SET_ACTUAL_VIEW', state.stepNumber)
    },
    SET_ACTUAL_VIEW({commit, dispatch, state},stepNumber){
      commit('setActualView', state.gameData[stepNumber].body)
      return dispatch('SET_ACTUAL_PROPERTY', stepNumber)
    },
    SET_ACTUAL_PROPERTY({commit},stepNumber){
      commit('setActualProperty', stepNumber)
    },

    SEND_DATA_TO_API(store, dataQuestion){

      // axios.post('https://tech1.med-game.ru/api/v1/answers', {
      //   "question_id": store.state.gameData[store.state.stepNumber].id,
      //   "test_id": store.state.testId,
      //   "body": {
      //     "description": dataQuestion
      //   }
      // })
      // .then(function (response) {
      //   console.log(response);
      // })
      // .catch(function (error) {
      //   console.log(error);        
      // })

      if (store.state.testId < 0) {
        console.log(dataQuestion);
      }      

    },
    setStepNumber(store, stepNumber){
      if (store.state.stepNumber !== stepNumber) {
        store.commit('setStepNumber', stepNumber)
        store.commit('setActualProperty', stepNumber)
        return store.dispatch('setActualView', store.state.gameData[stepNumber].body)
      }
    },
    setActualView(store, actualView){
      store.commit('setActualView', actualView)
      // return store.dispatch('setActualProperty', store.state.propertyList[store.state.stepNumber])
    },
    setActualProperty(store, actualProperty){
      store.commit('setActualProperty', actualProperty)
    },
    nextStep(store){
      if (store.state.stepNumber+1 < store.state.gameData.length) {
        return store.dispatch('setStepNumber', store.state.stepNumber+1)
      }
    },
    previousStep(store){
      if (store.state.stepNumber > 0) {
        return store.dispatch('setStepNumber', store.state.stepNumber-1)
      }
    },
    returnActualView(store){
      return store.dispatch('setActualView', store.state.gameData[store.state.stepNumber].body)
    },
    setCurrentAnswer(store, answerNumber){
      store.commit('setCurrentAnswer', answerNumber)
    },
    setManyCurrentAnswer(store, answerNumberValue){
      store.commit('setManyCurrentAnswer', answerNumberValue)
    },
    changeAnswerCheckbox(store, checkboxNumber){
      store.commit('changeAnswerCheckbox', checkboxNumber)
    },
    setCompleted(store, completed){
      store.commit('setCompleted', completed)
    },
    setFeedbackItem(store, feedbackItem){
      store.commit('setFeedbackItem', feedbackItem)
    },
    setAcceptCheckbox(store, acceptCheckbox){
      store.commit('setAcceptCheckbox', acceptCheckbox)
    },
    setViewedSection(store, numberSection){
      if (!store.state.actualProperty.viewedSections[numberSection]) {
        store.commit('setViewedSection', numberSection)
        return store.dispatch('increaseIndicator', 1)
      }      
    },
    increaseIndicator(store, indicatorValue){
      store.commit('increaseIndicator', indicatorValue)
    },
    // newStart(store){      
    //   store.commit('clearState')
    //   return store.dispatch('GET_DATA_FROM_API', store.state.testId)
    //   // return store.dispatch('GET_DATA_FROM_LOCAL', store.state.testData)
    // },
    setWindowHeight(store, windowHeight){
      store.commit('setWindowHeight', windowHeight)
    },
    addToStackHS(store, newElement){
      store.commit('addToStackHS', newElement)
    },
    hierarchyReturn(store){
      store.commit('hierarchyReturn')
    },
    doAction({dispatch, state}, action){
      if (action.name === "jumpToStep") {
        const stepIndex = state.gameData.findIndex(e => e.body?.id === action.stepId)
        if (stepIndex >= 0) {
          return dispatch("setStepNumber", stepIndex)
        }
        else{
          console.log("Не найден id перехода")
        }
      }
    },
    setSessionQR(store, session){
      store.commit('setSessionQR', session)
    },
    setQuestionsQR(store, questionsQR){
      store.commit('setQuestionsQR', questionsQR)
    },
    setSessionQR1(store, sessionQR1){
      store.commit('setSessionQR1', sessionQR1)
    },
    setSessionQR2(store, sessionQR2){
      store.commit('setSessionQR2', sessionQR2)
    },
    setSessionQR3(store, sessionQR3){
      store.commit('setSessionQR3', sessionQR3)
    },
    newStart(store) {
      store.commit('clearState');
      // store.commit('setRestart');
      return store.dispatch('GET_DATA_FROM_API', store.state.testId)
        .then(() => {
          return store.dispatch('nextStep');
        })
        .catch((error) => {
          console.log('Ошибка:');
          console.log(error);
          return error;
        });
    },
    
  },
  modules: {
  }
})

import { defineStore } from 'pinia'
const useAreaDataStore = defineStore('area', {
    state: () => ({
        areaArr:[],
        allDataCount:{
            
        }
    }),
})
export default useAreaDataStore
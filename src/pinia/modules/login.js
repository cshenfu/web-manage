import { defineStore } from 'pinia'
import piniaPersistConfig from "@/utils/persist"
const useUserStore = defineStore('user', {
    state: () => ({
        headerActicve:null,
    }),
    getters: {

    },
    actions: {

    },
    persist: piniaPersistConfig('user', ['headerActicve'])
})
export default useUserStore
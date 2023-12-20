<template>
    <SearchBar>
        <a-radio-group v-model:value="viewType" button-style="solid">
            <a-radio-button :value="1">
                <span class="align-center">
                    <iconpark-icon
                        :name="viewType == 1 ? 'dituxuanzhong' : 'ditumoren'"
                    ></iconpark-icon>
                    地图
                </span>
            </a-radio-button>
            <a-radio-button :value="2">
                <span class="align-center">
                    <iconpark-icon
                        :name="viewType == 2 ? 'liebiaoxuanzhong' : 'liebiaomoren'"
                    ></iconpark-icon>
                    列表
                </span>
            </a-radio-button>
        </a-radio-group>
    </SearchBar>
</template>
<script setup>
    import { ref } from 'vue';
    import SearchBar from '@/components/searchBar/SearchBar.vue';
    const viewType = ref(1);
</script>

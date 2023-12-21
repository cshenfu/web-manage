<template>
    <div class="geology-edit-component">
        <linkage></linkage>
        <soilProperty></soilProperty>
    </div>
</template>
<script setup>
    import linkage from '../../../components/linkage/linkage.vue';
    import soilProperty from './components/soilProperty.vue';
</script>
<style scoped lang="scss">
    @import './css/geologyEdit.scss';
</style>

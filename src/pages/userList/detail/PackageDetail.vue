<template>
    <div class="my-package">
        <template v-if="isHasBuy">
            <ul class="package-header-ul">
                <li class="package-header-li">
                    <span>平台</span>
                    <p
                        v-for="(item, pIndex) in platformTabs"
                        :key="pIndex"
                        :class="platformTabIndex == item.value ? 'tab-active' : ''"
                        @click="choosePlatformTab(item.value, 'platform')"
                        >{{ item.label }}</p
                    >
                </li>
                <li class="package-header-li">
                    <span>子平台</span>
                    <p
                        v-for="(m, index) in platformChildrenComputed"
                        :key="index"
                        :class="platformChildTabIndex == m.value ? 'tab-active' : ''"
                        @click="choosePlatformTab(m.value, 'childPlatform')"
                        >{{ m.label }}</p
                    >
                </li>
            </ul>
            <!-- Todo -->
            <ul class="my-package-tab">
                <li
                    v-for="(item, index) in tabListsComputed"
                    :key="index"
                    :class="tabIndex == item.value ? 'tab-active' : ''"
                    @click="chooseTab(item.value)"
                    >{{ item.label }}</li
                >
            </ul>
            <div class="package-content">
                <iconpark-icon name="fuwucishu" class="fuwu-cishu"></iconpark-icon>
                <span class="package-content-total">总次数：{{ infoData.totalNum }}</span>
                <span class="package-content-surplus">剩余次数：{{ infoData.residueNum }}</span>
            </div>
            <div class="package-history">
                <ul class="project-tabs-ul">
                    <li
                        class="project-tabs-li"
                        @click="choosePackageTabs(1)"
                        :class="activeKey == 1 ? 'active' : ''"
                        >开通记录</li
                    >
                    <li
                        class="project-tabs-li"
                        @click="choosePackageTabs(2)"
                        :class="activeKey == 2 ? 'active' : ''"
                        >使用记录</li
                    >
                </ul>
            </div>
            <package-list :activeKey="activeKey" :itemType="tabIndex"></package-list>
        </template>
        <!-- <div class="empty-content" v-if="!isHasBuy">
      <img src="@/assets/img/empty.png" alt="">
      <div class="empty-content-memo">您所在公司暂未开通任何服务可联系平台客服进行开通</div>
    </div> -->
    </div>
</template>

<script setup>
    import { ref, reactive, toRefs, onBeforeMount, onMounted, watchEffect, computed } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
    import PackageList from './components/PackageList.vue';
    import { getCompanyServiceDetail } from '@/api/modules/user';
    import { packageList } from '@/api/modules/package';
    import { ALL_SERVICE_TYPE_OPTIONS } from '@/assets/js/static';
    // 选中平台
    const platformTabs = ref([]);
    const platformTabIndex = ref(null);
    // 选中子平台
    const platformChildTabIndex = ref(null);
    const route = useRoute();
    const isHasBuy = ref(true);
    const tabIndex = ref(null);
    const chooseTab = (index) => {
        tabIndex.value = index;
        initData();
    };
    const activeKey = ref(1);
    const choosePackageTabs = (index) => {
        activeKey.value = index;
    };
    // 平台选择
    const choosePlatformTab = (val, type) => {
        if (type === 'platform') {
            platformTabIndex.value = val;
            let firstItem = platformTabs.value.filter((m) => m.value === platformTabIndex.value);
            platformChildTabIndex.value = firstItem[0]['children'][0]['value'];
            tabIndex.value = firstItem[0]['children'][0]['children'][0]['value'];
        } else {
            platformChildTabIndex.value = val;
            let arr = [];
            arr = platformTabs.value
                .filter((m) => m.value === platformTabIndex.value)[0]
                ['children'].filter((n) => n.value === platformChildTabIndex.value);
            console.log(arr, '我就是看看', platformTabIndex.value);
            tabIndex.value = arr[0].children[0]['value'];
        }
        initData();
    };
    // 动态计算服务列表
    const tabListsComputed = computed(() => {
        let arr = [];
        if (platformTabIndex.value) {
            arr = platformTabs.value
                .filter((m) => m.value === platformTabIndex.value)[0]
                ['children'].filter((n) => n.value === platformChildTabIndex.value);
            console.log(arr, '我就是看看', platformTabIndex.value);

            return arr[0].children;
        } else {
            return arr;
        }
    });
    // 动态计算子平台
    const platformChildrenComputed = computed(() => {
        if (platformTabIndex.value) {
            let arr = platformTabs.value.filter((m) => m.value === platformTabIndex.value);
            return arr[0]['children'];
        } else {
            return [];
        }
    });
    const router = useRouter();
    const infoData = ref({
        totalNum: 0,
        residueNum: 0,
    });
    // 所有的服务数据
    const allDataFn = async () => {
        try {
            let res = await packageList(route.query.companyId);
            if (res.data && res.data.length) {
                let itemTypeArr = [];
                res.data.forEach((m) => {
                    itemTypeArr.push(m.itemType);
                });
                const result = findStructuredData(itemTypeArr);
                if (Number(route.query.itemType)) {
                    const resultDefault = findStructuredData(Number(route.query.itemType));
                    platformTabIndex.value = resultDefault[0]['value'];
                    platformChildTabIndex.value = resultDefault[0]['children'][0]['value'];
                } else {
                    platformTabIndex.value = result[0]['value'];
                    platformChildTabIndex.value = result[0]['children'][0]['value'];
                }
                tabIndex.value =
                    Number(route.query.itemType) ||
                    result[0]['children'][0]['children'][0]['value'];
                platformTabs.value = result;
            } else {
                tabIndex.value = 0;
            }
        } catch (error) {}
    };
    // 返回包含层级名称和值的路径
    const findStructuredData = (input) => {
        // 递归查找目标值的完整路径
        const findFullPath = (target, nodes, path = []) => {
            for (const node of nodes) {
                const currentPath = [...path, node];
                if (node.value === target) return currentPath;
                if (node.children) {
                    const found = findFullPath(target, node.children, currentPath);
                    if (found) return found;
                }
            }
            return null;
        };

        // 构建层级结构
        const buildStructure = (paths) => {
            const root = { children: [] };

            paths.forEach((path) => {
                let current = root;
                path.forEach((node) => {
                    let existing = current.children.find((n) => n.value === node.value);
                    if (!existing) {
                        existing = {
                            label: node.label,
                            value: node.value,
                            children: [],
                        };
                        current.children.push(existing);
                    }
                    current = existing;
                });
            });

            return root.children;
        };

        // 处理数字输入（返回完整路径）
        if (typeof input === 'number') {
            const path = findFullPath(input, ALL_SERVICE_TYPE_OPTIONS);
            return path ? buildStructure([path]) : [];
        }

        // 处理数组输入（过滤+合并）
        if (Array.isArray(input)) {
            const allPaths = input
                .map((value) => findFullPath(value, ALL_SERVICE_TYPE_OPTIONS))
                .filter(Boolean);
            return buildStructure(allPaths);
        }

        return [];
    };

    const initData = async () => {
        let data = {
            companyId: route.query.companyId,
            itemType: tabIndex.value,
        };
        try {
            let res = await getCompanyServiceDetail(data);
            if (res.data) {
                infoData.value = res.data;
            } else {
                infoData.value.totalNum = 0;
                infoData.value.residueNum = 0;
            }
        } catch (err) {
            console.log('获取详情失败', err);
        }
    };
    onBeforeMount(async () => {
        await allDataFn();
        await initData();
    });
    onMounted(() => {
        //console.log('3.-组件挂载到页面之后执行-------onMounted')
    });
    watchEffect(() => {});
</script>
<style scoped lang="scss">
    .my-package {
        width: 100%;
        box-sizing: border-box;
        background: #ffffff;
        box-shadow: 0px 0px 6px 6px rgba(235, 235, 235, 0.1);
        padding: 24px 0;
        .package-header-ul {
            // padding-left: 30px;
            margin: 0 20px 20px 30px;
            border-bottom: 1px solid #ccc;
            .package-header-li {
                display: flex;
                align-items: center;
                padding: 10px 0;
                font-size: 16px;
                color: #363b4d;
                margin-bottom: 10px;
                span {
                    display: inline-block;
                    width: 80px;
                    // margin-right: 24px;
                }
                p {
                    margin-right: 24px;
                    cursor: pointer;
                }
            }
        }
        .my-package-tab {
            display: flex;
            margin: 0 24px 25px 30px;

            li {
                text-align: center;
                padding: 12px 0;
                cursor: pointer;
                color: #363b4d;
                font-size: 16px;
                font-weight: 500;
                margin-right: 24px;

                &:last-child {
                    margin-right: 0;
                }
            }
        }
        .tab-active {
            height: 38px;
            line-height: 38px;
            padding: 0 24px !important;
            background: #036b64;
            border-radius: 4px;
            color: #fff !important;
        }
        .package-content {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            height: 40px;
            background: #e5f0ef;
            margin: 0 24px 0 30px;
            border-radius: 4px;
            padding-left: 16px;
            span {
                line-height: 40px;
                margin-right: 30px;
                font-weight: bold;
                font-size: 14px;
                color: #363b4d;
                text-align: left;
                font-style: normal;
            }
            .fuwu-cishu {
                margin-right: 8px;
            }
        }

        .package-history {
            width: 100%;
            box-sizing: border-box;
            margin-top: 22px;
            padding: 0 24px 0 30px;
            border-bottom: 1px solid #e8ebf6;

            .project-tabs-ul {
                display: flex;

                .project-tabs-li {
                    font-size: 14px;
                    color: #363b4d;
                    line-height: 18px;
                    cursor: pointer;

                    &:hover {
                        color: #036b64;
                        font-weight: 600;
                    }

                    &::after {
                        content: '';
                        display: block;
                        height: 5px;
                        background: transparent;
                        border-radius: 2px;
                        margin-top: 12px;
                    }

                    &:first-child {
                        margin-right: 36px;
                    }
                }

                .active {
                    color: #036b64;
                    font-weight: 600;

                    &::after {
                        background: #036b64;
                        animation: fadeIn 0.3s ease-in-out;
                    }
                }
            }
        }
        .empty-content {
            width: 100%;
            height: calc(100vh - 50px);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            img {
                width: 113px;
                height: 120px;
            }
            .empty-content-memo {
                width: 210px;
                font-size: 14px;
                color: #7c8294;
                line-height: 24px;
                margin-top: 20px;
            }
        }
    }
</style>

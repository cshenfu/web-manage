import { getProvince } from '@/api/modules/public';
const cityClomun = {
    title: '所属',
    width: 120,
    dataIndex: 'value1',
};
// 去掉对象中值为空的属性
const removeEmpty = (obj) => {
    for (var i in obj) {
        if (obj[i] === null || obj[i] === undefined || obj[i] === '') {
            delete obj[i];
        }
    }
    return obj;
};
// 根据searchKey.rangeType获取相对应的省的数据、省市的数据、省市区的数据
const filterAreaInfo = (type,val) => {
    let result = [];
    switch (type) {
        case 1:
            result = val.map((item)=> {
                return {
                    ...item,
                    subList:null
                }
            })
        break;
        case 2:
            result = val.map((item)=> {
                return {
                    ...item,
                    subList: item.subList.map((secondItem)=> {
                        return {
                            ...secondItem,
                            subList:null
                        }
                    })
                }
            })
        break;
        case 3:
            result = val
    }
    return result;
};
// 获取省市区数据
const getAreaInfo = async() => {
    let result = [];
    try {
        const res = await getProvince();
        if(res.code === 200){
            result = res.data?.subList;
        }
    }catch (e) {
        console.log(e);
    }
    return result;
};
export {
    cityClomun,
    removeEmpty,
    filterAreaInfo,
    getAreaInfo
}
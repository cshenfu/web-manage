const flattenTree = (treeData, childrenKey = 'children') => {
    const result = [];

    const traverse = (nodes) => {
        if (!Array.isArray(nodes) || nodes.length === 0) return;

        nodes.forEach(node => {
            // 将当前节点加入结果数组
            result.push({
                ...node
            });

            // 如果存在子节点，递归处理
            if (node[childrenKey] && Array.isArray(node[childrenKey])) {
                traverse(node[childrenKey]);
                // 可选：是否保留children属性，如不需要可删除
                delete result[result.length - 1][childrenKey];
            }
        });
    };

    traverse(treeData);
    return result;
};

export default flattenTree;
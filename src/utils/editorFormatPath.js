const editorFormatPath = (innerHtml) => {
    console.log(innerHtml);
    if (!innerHtml) {
        return false;
    }
    const ele = new DOMParser().parseFromString(innerHtml);
    // const ele = new DOMParser().parseFromString(`
    // <h2><a href="" target="">
    // <span style="color: rgb(0, 0, 0); font-family: 宋体;">
    // 场岩土工程条件评价</span>
    // </a></h2>
    // <h3><span style="color: rgb(0, 0, 0);">场地土的腐蚀性评价</span></h3>
    // <p style="text-indent: 24pt;">
    // <span style="color: rgb(0, 0, 0); font-family: 宋体;">根据区域环境地质条件及邻近邻近勘测资料初步判定：场地内地下水对混凝土结构具微腐蚀性，对混凝土结构中的钢筋微腐蚀性。</span></p>
    // <h3><a href="" target=""><span style="color: rgb(0, 0, 0); font-family: 宋体;">不良地质现象及地质灾害</span></a></h3>
    // <p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">场地内部无影响拟建物安全的活动断裂，无岩溶，采空区，地面沉降等不良地质作用分布，场区为稳定性场地。</span></p>
    // <h3><a href="" target=""><span style="color: rgb(0, 0, 0); font-family: 宋体;">岩体质量分类及岩土体物理力学参数</span></a></h3>
    // <p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">根据室内试验，标准贯入试验，静力触探试验按《建筑地基基础设计规范》（</span><span style="color: rgb(0, 0, 0);">GB50007-2011</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）及《岩土工程勘察规范》（</span><span style="color: rgb(0, 0, 0);">GB50021-2001</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）对第四系土层的承载力及变形指标分析确定：</span></p>
    // <p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">各层土地基承载力特征值</span><span style="color: rgb(0, 0, 0);">fak(KPa)</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">和压缩模量</span><span style="color: rgb(0, 0, 0);">Es(Mpa)</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">建议采用下值：</span></p><p style="text-indent: 24pt;">
    // <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/one-step2/point-file/custom/image.png?AccessKeyId=STZREQM7W7H4AC1F5D5S&Expires=1714286915&x-obs-security-token=ggpjbi1ub3J0aC00TYF7ImFjY2VzcyI6IlNUWlJFUU03VzdINEFDMUY1RDVTIiwibWV0aG9kcyI6WyJ0b2tlbiJdLCJyb2xlIjpbXSwicm9sZXRhZ2VzIjpbXSwidGltZW91dF9hdCI6MTcxNDI4NTk5Njk2NiwidXNlciI6eyJkb21haW4iOnsiaWQiOiI4YWE3MDQzNGYyYzI0M2RhYTY1Y2M2OWU3YWU3ZWM3YSIsIm5hbWUiOiJ3dWh1YW5sdm5lbmcifSwiaWQiOiI0ZDNhYTQ5YmQwODk0MDhmOTcxOWZlMzkzNTg4OGVkOSIsIm5hbWUiOiJoaWRfcmlfMWYxbjNsMTQ5NF9jIiwicGFzc3dvcmRfZXhwaXJlc19hdCI6IiIsInVzZXJfdHlwZSI6MTZ9fRYIE8y_1MpZ1NkYM2cTXE33jG84LtuPtD8a8EFKQ1aLifO-H405E-NvGoxCquuHakTgWho1TSKJTnljEEwEAXBdmNmzCR280HPycZqJsHIFCPISO4b6qBgDb5lLtwCNs8LL0YfXZnVy_HqT_80DJz6qw4AH0Fxlo7Hcp7G75o-FqmT_pjDGKh8kcQM1cjWznvK29s5qV9lsZTukVY2WkASNGTsTWRzavRbCcKoBV0nUB4OMk6UvtCobyu2q0jnHlILX5rzta9bo77hjAr5nPBgjHpci4uF0OPXglAj6e-Xly8tNz29ifclM77XZ_8upmfq8XMvpKlpm9GMCjWs-H-w%3D&Signature=tpFC1tNwrNNutPQCg1IvkywWYBM%3D" alt="image.png" data-href="" style="">
    // <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/one-step2/point-file/custom/image.png?AccessKeyId=STZREQM7W7H4AC1F5D5S&Expires=1714286915&x-obs-security-token=ggpjbi1ub3J0aC00TYF7ImFjY2VzcyI6IlNUWlJFUU03VzdINEFDMUY1RDVTIiwibWV0aG9kcyI6WyJ0b2tlbiJdLCJyb2xlIjpbXSwicm9sZXRhZ2VzIjpbXSwidGltZW91dF9hdCI6MTcxNDI4NTk5Njk2NiwidXNlciI6eyJkb21haW4iOnsiaWQiOiI4YWE3MDQzNGYyYzI0M2RhYTY1Y2M2OWU3YWU3ZWM3YSIsIm5hbWUiOiJ3dWh1YW5sdm5lbmcifSwiaWQiOiI0ZDNhYTQ5YmQwODk0MDhmOTcxOWZlMzkzNTg4OGVkOSIsIm5hbWUiOiJoaWRfcmlfMWYxbjNsMTQ5NF9jIiwicGFzc3dvcmRfZXhwaXJlc19hdCI6IiIsInVzZXJfdHlwZSI6MTZ9fRYIE8y_1MpZ1NkYM2cTXE33jG84LtuPtD8a8EFKQ1aLifO-H405E-NvGoxCquuHakTgWho1TSKJTnljEEwEAXBdmNmzCR280HPycZqJsHIFCPISO4b6qBgDb5lLtwCNs8LL0YfXZnVy_HqT_80DJz6qw4AH0Fxlo7Hcp7G75o-FqmT_pjDGKh8kcQM1cjWznvK29s5qV9lsZTukVY2WkASNGTsTWRzavRbCcKoBV0nUB4OMk6UvtCobyu2q0jnHlILX5rzta9bo77hjAr5nPBgjHpci4uF0OPXglAj6e-Xly8tNz29ifclM77XZ_8upmfq8XMvpKlpm9GMCjWs-H-w%3D&Signature=tpFC1tNwrNNutPQCg1IvkywWYBM%3D" alt="image.png" data-href="" style="">
    // <img src="https://whln.obs.cn-north-4.myhuaweicloud.com:443/one-step2/point-file/custom/image.png?AccessKeyId=STZREQM7W7H4AC1F5D5S&Expires=1714286915&x-obs-security-token=ggpjbi1ub3J0aC00TYF7ImFjY2VzcyI6IlNUWlJFUU03VzdINEFDMUY1RDVTIiwibWV0aG9kcyI6WyJ0b2tlbiJdLCJyb2xlIjpbXSwicm9sZXRhZ2VzIjpbXSwidGltZW91dF9hdCI6MTcxNDI4NTk5Njk2NiwidXNlciI6eyJkb21haW4iOnsiaWQiOiI4YWE3MDQzNGYyYzI0M2RhYTY1Y2M2OWU3YWU3ZWM3YSIsIm5hbWUiOiJ3dWh1YW5sdm5lbmcifSwiaWQiOiI0ZDNhYTQ5YmQwODk0MDhmOTcxOWZlMzkzNTg4OGVkOSIsIm5hbWUiOiJoaWRfcmlfMWYxbjNsMTQ5NF9jIiwicGFzc3dvcmRfZXhwaXJlc19hdCI6IiIsInVzZXJfdHlwZSI6MTZ9fRYIE8y_1MpZ1NkYM2cTXE33jG84LtuPtD8a8EFKQ1aLifO-H405E-NvGoxCquuHakTgWho1TSKJTnljEEwEAXBdmNmzCR280HPycZqJsHIFCPISO4b6qBgDb5lLtwCNs8LL0YfXZnVy_HqT_80DJz6qw4AH0Fxlo7Hcp7G75o-FqmT_pjDGKh8kcQM1cjWznvK29s5qV9lsZTukVY2WkASNGTsTWRzavRbCcKoBV0nUB4OMk6UvtCobyu2q0jnHlILX5rzta9bo77hjAr5nPBgjHpci4uF0OPXglAj6e-Xly8tNz29ifclM77XZ_8upmfq8XMvpKlpm9GMCjWs-H-w%3D&Signature=tpFC1tNwrNNutPQCg1IvkywWYBM%3D" alt="image.png" data-href="" style="">
    // </p>
    // <h3><a href="" target=""><span style="color: rgb(0, 0, 0); font-family: 宋体;">场区工程地质条件评价</span></a></h3><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">场地内部无影响拟建物安全的活动断裂，无岩溶，采空区，地面沉降等不良地质作用分布，场区为稳定性场地。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">综上述，拟建风电场地稳定性较好，适宜本工程建设。</span></p>
    // <h3><a href="" target=""><span style="color: rgb(0, 0, 0); font-family: 宋体;">地基评价</span></a></h3><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">1</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）拟建场地内①杂填土形成时间段，土质较疏松，性质变化大，分布不稳定，不宜作为天然地基应全部挖出。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">2</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）拟建筑物建议采用预应力管桩基础。工程桩施工前应先进行单桩静载试验，散装竖向承载力设计值应根据静载试验确定。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">3</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）桩基础可选择第</span><span style="color: rgb(0, 0, 0);">5</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">层粉砂作为桩端持力层。桩基持力层可在下一阶段勘测中根据现场地质条件进一步确定。根据区域地质资料、邻近工程勘测资料并结合当地建筑经验。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">4</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）基坑开挖后如遇其他坑，坟，井等人工洞穴应单独处理。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">5</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）基坑开挖时若具备放坡条件，可采用</span><span style="color: rgb(0, 0, 0);">1:1</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">放坡开挖。如不能满足</span><span style="color: rgb(0, 0, 0);">1:1</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">放坡开挖，建议进行专门基坑支护方案设计。当开挖深度位于水位以下时，应先降水后开挖。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">6</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）不良地质作用</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">拟建场址区内无诸如：滑坡、泥石流、危岩坠落以及采空塌陷区、人工洞穴、地面沉陷等不良地质作用发育。</span></p><p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">（</span><span style="color: rgb(0, 0, 0);">7</span><span style="color: rgb(0, 0, 0); font-family: 宋体;">）冻土深度</span></p>
    // <p style="text-indent: 24pt;"><span style="color: rgb(0, 0, 0); font-family: 宋体;">拟建区域无地下冻土层。</span></p>`, 
    // 'text/html');
    const imgs = (ele.body.getElementsByTagName('img'));
    for (let index = 0; index < imgs.length; index++) {
        const element = imgs[index];
        const src = element.getAttribute('src')
        if (src) {
            const formatSrc = src.split(':443/')[1].split('?')[0];
            element.src = formatSrc;
        }
    }
    const htmls = ele.body.innerHTML;
    return htmls;
}
export{
    editorFormatPath
}
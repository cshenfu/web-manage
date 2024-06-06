export const checkLogIsOpen = ()=> {
    if (process.env.NODE_ENV == 'production') {
        (function noDebugger() {
          function testDebugger() {
            var d = new Date();
            debugger;
            if (new Date() - d > 10) {
              document.body.innerHTML = '<div style="color:red;font-size:18px;margin:20px">年轻人，不要太好奇</div>';
              return true;
            }
            return false;
          }
    
          function start() {
            while (testDebugger()) {
              testDebugger();
            }
          }
    
          if (!testDebugger()) {
            window.onblur = function () {
              setTimeout(function () {
                start();
              }, 500);
            };
          } else {
            start();
          }
        })();
      }
}
// 根据省市区code数组递归查出相对应的省市区名称
export const getAreaName =  (codes, regions)=> { 
  if (codes.length === 0 || !codes[0]) {  
    return '--';  
  }
  const firstCode = codes[0];  
  const foundRegion = regions.find((region) => region.regionCode === firstCode);  
  
  if (!foundRegion) {  
   return '' 
  }  
  
  if (codes.length === 1) {  
    return foundRegion.regionName;  
  } else {  
    const childCodes = codes.slice(1);
    const childNames = getAreaName(childCodes, foundRegion.subList);
   return foundRegion.regionName + '/' + childNames;
  }
}  
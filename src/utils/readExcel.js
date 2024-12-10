// utils.js
import * as XLSX from 'xlsx';
const arrayBufferToBinaryString = (arrayBuffer)=> {
    const uint8Array = new Uint8Array(arrayBuffer);
    const binaryString = String.fromCharCode.apply(null, uint8Array);
    return binaryString;
  }
//   判断exce文件是否加密文件
const  isExcelEncrypted = (file)=> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
    
        reader.onload = function(e) {
          const arrayBuffer = e.target.result;  // 获取 ArrayBuffer 数据
          const binaryString = arrayBufferToBinaryString(arrayBuffer);  
    
          try {
            const data = XLSX.read(binaryString, { type: 'binary' });
            console.log('data', data);
            // 检查是否有 Props 或 Directory 字段来判断是否加密
            if (!data.Props || !data.Directory) {
              resolve(true);
            } else {
              resolve(false);
            }
          } catch (error) {
            reject('Error reading file: ' + error); // 读取文件时出现错误
          }
        };
    
        reader.onerror = function(e) {
          reject('Error reading file: ' + e); // 读取文件失败
        };
    
        reader.readAsArrayBuffer(file); // 以 ArrayBuffer 方式读取文件
      });
}
// 读取文件内容
const readExcelFile = (file)=> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      const filterData = jsonData.filter(item => item&&item.length>0);
      const result = filterData.map(row => {
        const obj = {};
        row.forEach((cell, index) => {
          obj[jsonData[0][index]] = cell;
        });
        return obj;
      });
      resolve(result);
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsArrayBuffer(file);
  });
}
export {
    readExcelFile,
    isExcelEncrypted
}

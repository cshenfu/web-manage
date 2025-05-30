// 校验pdf文件
import * as pdfjsLib from 'pdfjs-dist';
// import pdfWorker from "/js/pdf.worker.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc = '/js/pdf.worker.js';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import * as JSZip from 'jszip';
// 校验pdf
const checkPdfEncryption = async (file) => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const arrayBuffer = e.target.result;
            try {
                const pdfDocument = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                console.log('--pdfDocument--', pdfDocument);
                resolve(false);
            } catch (error) {
                resolve(true);
            }
        };
        reader.readAsArrayBuffer(file);
    });
};
// 校验word文件
const checkDocxEncryption = async (file) => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const arrayBuffer = e.target.result;
            try {
                await mammoth.extractRawText({ arrayBuffer });
                resolve(false);
            } catch (error) {
                resolve(true);
            }
        };
        reader.readAsArrayBuffer(file);
    });
};
// 替换旧的 arrayBufferToBinaryString 实现
const arrayBufferToBinaryString = (arrayBuffer) => {
    const uint8Array = new Uint8Array(arrayBuffer);
    const chunkSize = 0x8000; // 每次处理32KB避免堆栈溢出
    const chunks = [];
    for (let i = 0; i < uint8Array.length; i += chunkSize) {
      const chunk = uint8Array.subarray(i, i + chunkSize);
      chunks.push(String.fromCharCode.apply(null, chunk));
    }
    return chunks.join('');
  };
  
//   判断exce文件是否加密文件
const isExcelEncrypted2 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function (e) {
            const arrayBuffer = e.target.result; // 获取 ArrayBuffer 数据
            const binaryString = arrayBufferToBinaryString(arrayBuffer);

            try {
                const data = XLSX.read(binaryString, { type: 'binary' });
                console.log('data', data);
                // 检查是否有 Props 或 Directory 字段来判断是否加密
                if (!data.Workbook) {
                    resolve(true);
                } else {
                    resolve(false);
                }
            } catch (error) {
                reject('Error reading file: ' + error); // 读取文件时出现错误
            }
        };

        reader.onerror = function (e) {
            reject('Error reading file: ' + e); // 读取文件失败
        };

        reader.readAsArrayBuffer(file); // 以 ArrayBuffer 方式读取文件
    });
};
const isLikelyEncrypted = (cellData)=> {
    const nonAsciiRegex = /[\x00-\x1F\x7F-\xFF]/g;
    const nonAsciiCount = (cellData.match(nonAsciiRegex) || []).length;
    const threshold = 0.5;
    
    return nonAsciiCount / cellData.length > threshold;
  }
  
const isExcelEncrypted = async (file)=> {
    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const sampleCells = ['A1', 'A2', 'A3', 'A4']; 
      return sampleCells.some(cell => {
        const cellData = firstSheet[cell]?.v || '';
        return isLikelyEncrypted(String(cellData));
      });
    } catch (e) {
      return true; 
    }
  }


export { checkPdfEncryption, checkDocxEncryption, isExcelEncrypted };

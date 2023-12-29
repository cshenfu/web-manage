const isAltitude = (str) => {  
    const pattern = /^(-)?\d+(\.\d+)?$/;  
    return pattern.test(str);  
}
export {
    isAltitude
}

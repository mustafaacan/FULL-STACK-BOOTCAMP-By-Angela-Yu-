
const add = (a,b) =>{
    return a + b ;
}

const subs = (a,b) =>{
    return a - b ;
}

const multp = (a,b) =>{
    return a * b ;
}

const divide = (a,b) =>{
    return (a===null || a=== NaN || a===undefined) || (b===null || b=== NaN || b===undefined || b===Infinity ) ? 
    NaN: a/b ;
}

export default add;
export {subs, multp, divide};
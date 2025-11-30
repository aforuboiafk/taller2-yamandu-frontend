import axios from "axios";

const URL_PERRITOS = "https://dog.ceo/api/breeds/image/random";
const getPerritos = async()=>{
    
    const response = await axios.get(URL_PERRITOS);
    const perrito = {
        image: response.data.message,
        status: response.data.status
    };

    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(perrito);
        }, 5000)
    });
 
}

// data =  ["1", "2"].map(n=> parseInt(n))
// [1,2]


export {getPerritos};
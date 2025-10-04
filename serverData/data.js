let getData = async ()=>{
    try {
        let loadData = await fetch("https://jsonplaceholder.typicode.com/posts/")
        let data = await loadData.json();
        return data
    } catch (error) {
        console.log(error);
    }
    return newData;
}
module.exports =getData;
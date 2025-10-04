fetch("http://localhost:8080/users")
    .then(res => res.json())
    .then(data => {
        console.log(data);
        document.getElementById("client").innerText = JSON.stringify(data,null,2)
    })
    .catch(err => {
        console.log("hello", err);

    })
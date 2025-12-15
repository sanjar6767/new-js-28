getData("https://693d3d02f55f1be7930240a8.mockapi.io/api/v1/users")
let parent = document.getElementById("parent")
let model = document.getElementById("model") 
let one = document.getElementById("one")
let two = document.getElementById("two") 
let thre = document.getElementById("thre")
let save = document.getElementById("save")


function getData(url) {
    fetch(url)
        .then((respons) => {
            return respons.json()
        }).then((data) => {
            parent.innerHTML = ``
            console.log(data)
            data.forEach((item) => {
                let div = document.createElement("div")
                let btndelete = document.createElement("button")
                let btnedit = document.createElement("button")
                btndelete.textContent = "delete"
                btnedit.textContent = "edit"
                div.innerHTML = `
            <img width="100px" src="${item.avatar}"/>
            <h1>${item.name}</h1>
            <h1 style="color:red;">email:${item.email}</h1>
            <h1>${item.addres}</h1>
            <h1>age:${item.age}</h1>
            `
                parent.appendChild(div)
                parent.appendChild(btndelete)
                parent.appendChild(btnedit)
                btnedit.addEventListener("click", () => {
                    model.style.display = "block" 
                })
                              

                btndelete.addEventListener("click", () => {
                    deleteelement(item.id)
                    alert("element ochirilmoqda")
                })
            })
            function editelement(id) {
                fetch(`${url}/${id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: `${one.value}`,
                        email: `${two.value}`,
                        age: `${thre.value}`,
                    })
                }).then((respons)=>{

                })
                save.addEventListener("click",()=>{
                    editelement(item.id)
                    console.log(item.id)
                })  
            }

            function deleteelement(id) {
                fetch(`${url}/${id}`, {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }).then((respons) => {
                    getData(url)
                })
            }
        })
}

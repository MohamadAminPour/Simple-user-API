let content = document.querySelector(".content")

fetch("http://localhost:5500/api/users")
  .then((res) => res.json())
  .then((data) => {
    console.log(data.users);

    data.users.map((user)=>{   
        content.insertAdjacentHTML("beforeend",`
            <p>${user.name}</p>
        `)
    })
  });



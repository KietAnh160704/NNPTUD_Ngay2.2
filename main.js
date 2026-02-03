async function getData() {
    try {
        let res = await fetch('http://localhost:3000/posts');
        let posts = await res.json();
        let body = document.getElementById('table_body');
        body.innerHTML = '';
        for (const post of posts) {
            const rowClass = post.isDeleted ? 'deleted' : '';
            body.innerHTML += `<tr class="${rowClass}">
                <td>${post.id}</td>
                <td>${post.title}</td>
                <td>${post.views}</td>
                <td><input type='submit' value='Delete' onclick='
                Delete(${post.id})'></td>
            </tr>`
        }
    } catch (error) {
        console.log(error);
    }
}

async function getNextId() {
    let res = await fetch('http://localhost:3000/posts');
    let posts = await res.json();
    let maxId = 0;
    for (const post of posts) {
        let numId = parseInt(post.id, 10);
        if (!Number.isNaN(numId) && numId > maxId) {
            maxId = numId;
        }
    }
    return (maxId + 1).toString();
}

async function Save() {
    let id = document.getElementById('txt_id').value;
    let title = document.getElementById('txt_title').value;
    let views = document.getElementById('txt_views').value;
    if (id) {
        let getItem = await fetch('http://localhost:3000/posts/' + id);
        if (getItem.ok) {
            let item = await getItem.json();
            //edit
            let res = await fetch('http://localhost:3000/posts/' + id, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: item.id,
                    title: title,
                    views: views,
                    isDeleted: item.isDeleted === true
                })
            })
            if (res.ok) {
                console.log("thanh cong");
                await getData();
            }
        }
    } else {
        //create with maxId + 1
        let newId = await getNextId();
        let res = await fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: newId,
                title: title,
                views: views,
                isDeleted: false
            })
        })
        if (res.ok) {
            console.log("thanh cong");
            await getData();
        }
    }
}
async function Delete(id) {
    let res = await fetch('http://localhost:3000/posts/' + id, {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            isDeleted: true
        })
    })
    if (res.ok) {
        console.log("xoa thanh cong");
        await getData();
    }
}
getData();

const form = document.querySelector('#post-form');
const inputTitle = document.getElementById('input-title');
const inputconteudo = document.getElementById('input-body');

const responsePostagem = document.getElementById('response-post');
const btnGet = document.getElementById('btn-get');
const postList = document.getElementById('post-list');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    console.log(inputTitle.value);
    console.log(inputconteudo.value);

    const novaPostagem = {
        title: inputTitle.value,
        body: inputconteudo.value,
        userId: 1
    };

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaPostagem)
    });

    const retornoAPI = await response.json();

    console.log(retornoAPI);
    console.log('chegou aqui');

    responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2);

    form.reset();
});

btnGet.addEventListener('click', async function () {
    postList.innerHTML = 'Carregando posts...';

    const response = await fetch(API_URL + '?_limit=5');
    const posts = await response.json();

    postList.innerHTML = '';

    posts.forEach(function (post) {
        const item = document.createElement('li');
        item.textContent = post.id + ' - ' + post.title;
        postList.append(item);
    });
});










